// Tela de Login (tela 1)
// Tem dois modos na mesma tela: "Entrar" e "Criar conta".
// Fiz o cadastro aqui dentro mesmo, pra não criar uma tela extra (o projeto pede só 5).
// O login só funciona com uma conta que já foi cadastrada.
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LoginScreenProps } from '../navigation/types';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import { colors, radius, shadow } from '../theme/colors';

type Mode = 'login' | 'register';

// Cada campo pode ter sua mensagem de erro, que aparece embaixo dele
interface FormErrors {
  name?: string;
  city?: string;
  email?: string;
  password?: string;
  confirm?: string;
}

// confere se o e-mail tem o formato algo@algo.algo
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginScreen({ navigation }: LoginScreenProps) {
  const insets = useSafeAreaInsets();
  const { login, register } = useAuth();

  const [mode, setMode] = useState<Mode>('login');
  const isRegister = mode === 'register';

  // campos do formulário (nome, cidade, confirmação e tipo só aparecem no cadastro)
  const [name, setName] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirm, setConfirm] = useState<string>('');
  const [role, setRole] = useState<UserRole>('adotante');

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState<boolean>(false); // fica true enquanto aparece o "Entrando..."

  // Troca entre "Entrar" e "Criar conta" limpando os erros e as senhas
  const switchMode = (next: Mode) => {
    setMode(next);
    setErrors({});
    setPassword('');
    setConfirm('');
  };

  // Apaga o erro de um campo assim que a pessoa começa a corrigir
  const clearError = (field: keyof FormErrors) => {
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  // Se algum campo estiver errado, guarda a mensagem pra mostrar embaixo dele
  const validate = (): boolean => {
    const next: FormErrors = {};
    if (isRegister) {
      if (name.trim().length < 2) next.name = 'Informe seu nome.';
      if (city.trim().length < 2) next.city = 'Informe sua cidade.';
    }
    if (!email.trim()) next.email = 'Informe seu e-mail.';
    else if (!EMAIL_REGEX.test(email.trim())) next.email = 'E-mail inválido.';
    if (!password) next.password = 'Informe sua senha.';
    else if (password.length < 4) next.password = 'A senha deve ter ao menos 4 caracteres.';
    if (isRegister && confirm !== password) next.confirm = 'As senhas não são iguais.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  // Botão "Entrar"
  const handleLogin = () => {
    if (loading || !validate()) return; // tem erro? então nem continua
    setLoading(true);
    // espera um pouquinho pra parecer um login de verdade (não tem servidor)
    setTimeout(() => {
      const result = login(email, password);
      setLoading(false);

      if (result === 'not_found') {
        setErrors({ email: 'Não existe conta com esse e-mail. Crie uma conta primeiro.' });
        return;
      }
      if (result === 'wrong_password') {
        setErrors({ password: 'Senha incorreta.' });
        return;
      }
      // usei replace pra o botão "voltar" do celular não trazer de volta pro Login
      navigation.replace('Main');
    }, 1000);
  };

  // Botão "Criar conta"
  const handleRegister = () => {
    if (loading || !validate()) return;
    const result = register({ name, city, email, password, role });

    if (result === 'email_in_use') {
      setErrors({ email: 'Já existe uma conta com esse e-mail. Tente entrar.' });
      return;
    }
    // deu certo: volto pro modo "Entrar" com o e-mail já preenchido
    Alert.alert('Conta criada! 🎉', `Bem-vindo(a), ${name.trim()}! Agora é só entrar com seu e-mail e senha.`);
    switchMode('login');
  };

  const handleForgotPassword = () => {
    Alert.alert(
      'Recuperar senha',
      email.trim()
        ? `Enviamos as instruções de recuperação para ${email.trim()}.`
        : 'Digite seu e-mail no campo acima para receber o link de recuperação.',
    );
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.container}>
        {/* Formas decorativas do fundo */}
        <View style={styles.blobTopRight} />
        <View style={styles.blobLeft} />
        <Ionicons name="paw" size={22} color={colors.primaryBorder} style={styles.pawA} />
        <Ionicons name="paw" size={30} color={colors.primaryBorder} style={styles.pawB} />
        <Ionicons name="paw" size={20} color="#CFEDE9" style={styles.pawC} />

        <ScrollView
          contentContainerStyle={[styles.content, { paddingTop: insets.top + (isRegister ? 20 : 40), paddingBottom: insets.bottom + 24 }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={[styles.header, isRegister && styles.headerCompact]}>
            <View style={styles.logo}>
              <Ionicons name="paw" size={42} color="#FFFFFF" />
            </View>
            <Text style={styles.brand}>
              Adota<Text style={styles.brandAccent}>Pet</Text>
            </Text>
            <View style={styles.taglineRow}>
              <Text style={styles.tagline}>
                {isRegister ? 'Crie sua conta para começar ' : 'Conectando pets a lares amorosos '}
              </Text>
              <Ionicons name="heart" size={13} color={colors.teal} />
            </View>
          </View>

          {/* Campos que só existem no cadastro */}
          {isRegister && (
            <>
              <Text style={styles.label}>Como você quer usar o AdotaPet?</Text>
              <View style={styles.roleRow}>
                {(['adotante', 'protetor'] as const).map((r) => {
                  const active = role === r;
                  return (
                    <Pressable
                      key={r}
                      onPress={() => setRole(r)}
                      style={[styles.roleOption, active && styles.roleOptionActive]}
                      accessibilityRole="button"
                      accessibilityState={{ selected: active }}
                    >
                      <Ionicons
                        name={r === 'adotante' ? 'home' : 'shield-checkmark'}
                        size={18}
                        color={active ? '#FFFFFF' : colors.tealDark}
                      />
                      <Text style={[styles.roleText, active && styles.roleTextActive]}>
                        {r === 'adotante' ? 'Quero adotar' : 'Sou protetor'}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              <Text style={[styles.label, styles.labelSpacing]}>Nome</Text>
              <View style={[styles.inputWrap, errors.name ? styles.inputError : null]}>
                <Ionicons name="person-outline" size={18} color={colors.textMuted} />
                <TextInput
                  style={styles.input}
                  placeholder="Seu nome"
                  placeholderTextColor={colors.textLight}
                  value={name}
                  onChangeText={(t) => {
                    setName(t);
                    clearError('name');
                  }}
                  autoCapitalize="words"
                />
              </View>
              {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}

              <Text style={[styles.label, styles.labelSpacing]}>Cidade</Text>
              <View style={[styles.inputWrap, errors.city ? styles.inputError : null]}>
                <Ionicons name="location-outline" size={18} color={colors.textMuted} />
                <TextInput
                  style={styles.input}
                  placeholder="Ex.: João Pessoa, PB"
                  placeholderTextColor={colors.textLight}
                  value={city}
                  onChangeText={(t) => {
                    setCity(t);
                    clearError('city');
                  }}
                  autoCapitalize="words"
                />
              </View>
              {errors.city && <Text style={styles.errorText}>{errors.city}</Text>}
            </>
          )}

          <Text style={[styles.label, isRegister && styles.labelSpacing]}>E-mail</Text>
          <View style={[styles.inputWrap, errors.email ? styles.inputError : null]}>
            <Ionicons name="mail-outline" size={18} color={colors.textMuted} />
            <TextInput
              style={styles.input}
              placeholder="seuemail@exemplo.com"
              placeholderTextColor={colors.textLight}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={email}
              onChangeText={(t) => {
                setEmail(t);
                clearError('email');
              }}
              editable={!loading}
              returnKeyType="next"
            />
          </View>
          {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

          <Text style={[styles.label, styles.labelSpacing]}>Senha</Text>
          <View style={[styles.inputWrap, errors.password ? styles.inputError : null]}>
            <Ionicons name="lock-closed" size={18} color={colors.textMuted} />
            <TextInput
              style={styles.input}
              placeholder={isRegister ? 'Crie uma senha (mín. 4 caracteres)' : 'Digite sua senha'}
              placeholderTextColor={colors.textLight}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              value={password}
              onChangeText={(t) => {
                setPassword(t);
                clearError('password');
              }}
              editable={!loading}
              returnKeyType="done"
              onSubmitEditing={isRegister ? undefined : handleLogin}
            />
            <Pressable onPress={() => setShowPassword((v) => !v)} hitSlop={10} accessibilityLabel="Mostrar ou ocultar senha">
              <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color={colors.textMuted} />
            </Pressable>
          </View>
          {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

          {isRegister && (
            <>
              <Text style={[styles.label, styles.labelSpacing]}>Confirmar senha</Text>
              <View style={[styles.inputWrap, errors.confirm ? styles.inputError : null]}>
                <Ionicons name="lock-closed-outline" size={18} color={colors.textMuted} />
                <TextInput
                  style={styles.input}
                  placeholder="Digite a senha de novo"
                  placeholderTextColor={colors.textLight}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  value={confirm}
                  onChangeText={(t) => {
                    setConfirm(t);
                    clearError('confirm');
                  }}
                  returnKeyType="done"
                  onSubmitEditing={handleRegister}
                />
              </View>
              {errors.confirm && <Text style={styles.errorText}>{errors.confirm}</Text>}
            </>
          )}

          {!isRegister && (
            <Pressable onPress={handleForgotPassword} style={styles.forgot} hitSlop={8}>
              <Text style={styles.forgotText}>Esqueci minha senha</Text>
            </Pressable>
          )}

          {/* Botão principal: muda conforme o modo */}
          <Pressable
            onPress={isRegister ? handleRegister : handleLogin}
            disabled={loading}
            style={({ pressed }) => [styles.primaryButton, (pressed || loading) && styles.primaryButtonPressed]}
            accessibilityRole="button"
          >
            {loading ? (
              <>
                <ActivityIndicator color="#FFFFFF" />
                <Text style={[styles.primaryText, styles.loadingText]}>Entrando...</Text>
              </>
            ) : (
              <>
                <Text style={styles.primaryText}>{isRegister ? 'Criar conta' : 'Entrar'}</Text>
                <Ionicons name={isRegister ? 'checkmark' : 'arrow-forward'} size={18} color="#FFFFFF" />
              </>
            )}
          </Pressable>

          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>{isRegister ? 'Já tem conta?' : 'Ainda não tem conta?'}</Text>
            <View style={styles.dividerLine} />
          </View>

          <Pressable
            onPress={() => switchMode(isRegister ? 'login' : 'register')}
            style={({ pressed }) => [styles.secondaryButton, pressed && { backgroundColor: colors.tealSoft }]}
            accessibilityRole="button"
          >
            <Ionicons name={isRegister ? 'log-in-outline' : 'person-add'} size={17} color={colors.tealDark} />
            <Text style={styles.secondaryText}>
              {isRegister ? 'Voltar para o login' : 'Criar conta como Adotante ou Protetor'}
            </Text>
          </Pressable>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    flex: 1,
    backgroundColor: colors.background,
    overflow: 'hidden',
  },
  blobTopRight: {
    position: 'absolute',
    top: -60,
    right: -80,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: '#FFE8D6',
  },
  blobLeft: {
    position: 'absolute',
    top: 220,
    left: -110,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#E2F5F2',
  },
  pawA: { position: 'absolute', top: 110, left: 60 },
  pawB: { position: 'absolute', top: 130, right: 50 },
  pawC: { position: 'absolute', top: 200, left: 36 },
  content: {
    paddingHorizontal: 24,
    flexGrow: 1,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  headerCompact: {
    marginBottom: 24,
  },
  roleRow: {
    flexDirection: 'row',
    gap: 10,
  },
  roleOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 48,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.teal,
    backgroundColor: colors.surface,
  },
  roleOptionActive: {
    backgroundColor: colors.teal,
  },
  roleText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.tealDark,
  },
  roleTextActive: {
    color: '#FFFFFF',
  },
  logo: {
    width: 84,
    height: 84,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-6deg' }],
    ...shadow,
    shadowOpacity: 0.25,
  },
  brand: {
    fontSize: 32,
    fontWeight: '900',
    color: colors.text,
    marginTop: 18,
    letterSpacing: -0.5,
  },
  brandAccent: {
    color: colors.primary,
  },
  taglineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  tagline: {
    fontSize: 14,
    color: colors.textMuted,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  labelSpacing: {
    marginTop: 18,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    height: 54,
  },
  inputError: {
    borderColor: colors.danger,
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: colors.text,
  },
  errorText: {
    color: colors.danger,
    fontSize: 12,
    marginTop: 6,
  },
  forgot: {
    alignSelf: 'flex-end',
    marginTop: 14,
  },
  forgotText: {
    color: colors.tealDark,
    fontWeight: '600',
    fontSize: 13,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    height: 56,
    marginTop: 24,
    ...shadow,
    shadowOpacity: 0.3,
    shadowColor: colors.primary,
  },
  primaryButtonPressed: {
    backgroundColor: colors.primaryDark,
  },
  primaryText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
    marginRight: 8,
  },
  loadingText: {
    marginLeft: 10,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 48,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    marginHorizontal: 10,
    color: colors.textLight,
    fontSize: 12,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.teal,
    borderRadius: radius.md,
    height: 54,
    marginTop: 18,
    backgroundColor: colors.surface,
  },
  secondaryText: {
    color: colors.tealDark,
    fontWeight: '700',
    fontSize: 14,
    marginLeft: 8,
  },
});

// Aqui ficam as contas cadastradas e quem está logado agora.
// Antes qualquer e-mail entrava; agora o login só funciona com uma conta
// que foi criada pelo cadastro (ou com a conta de teste abaixo).
// Tudo fica na memória: se fechar o app, as contas novas somem.
import React, { createContext, ReactNode, useCallback, useContext, useMemo, useState } from 'react';
import { LoginResult, NewUserData, RegisterResult, User } from '../types';

interface AuthContextValue {
  currentUser: User | null;
  register: (data: NewUserData) => RegisterResult;
  login: (email: string, password: string) => LoginResult;
  logout: () => void;
}

// Conta que já vem pronta, pra não precisar cadastrar toda vez que for testar.
// Se quiser que o app comece sem nenhuma conta, é só deixar essa lista vazia: []
const TEST_ACCOUNTS: User[] = [
  {
    name: 'Rodrigo',
    city: 'São Paulo, SP',
    email: 'rodrigo@uniesp.edu.br',
    password: '1234',
    role: 'adotante',
  },
];

// comparo e-mails sempre em minúsculo e sem espaço, assim "Rodrigo@..." e "rodrigo@..." são o mesmo
const cleanEmail = (email: string): string => email.trim().toLowerCase();

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>(TEST_ACCOUNTS);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Cadastro: não deixa criar duas contas com o mesmo e-mail
  const register = useCallback(
    (data: NewUserData): RegisterResult => {
      const email = cleanEmail(data.email);
      if (users.some((u) => u.email === email)) {
        return 'email_in_use';
      }
      setUsers((prev) => [...prev, { ...data, name: data.name.trim(), city: data.city.trim(), email }]);
      return 'ok';
    },
    [users],
  );

  // Login: primeiro vejo se o e-mail existe, depois se a senha bate
  const login = useCallback(
    (email: string, password: string): LoginResult => {
      const user = users.find((u) => u.email === cleanEmail(email));
      if (!user) return 'not_found';
      if (user.password !== password) return 'wrong_password';
      setCurrentUser(user);
      return 'ok';
    },
    [users],
  );

  const logout = useCallback(() => setCurrentUser(null), []);

  const value = useMemo<AuthContextValue>(
    () => ({ currentUser, register, login, logout }),
    [currentUser, register, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// As telas usam assim: const { currentUser, login } = useAuth();
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth deve ser usado dentro de <AuthProvider>');
  }
  return ctx;
}

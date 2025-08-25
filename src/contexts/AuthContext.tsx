import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  joinDate: string;
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
  goals: string[];
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, fitnessLevel: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    if (email === 'test@powergym.com' && password === 'password') {
      setUser({
        id: '1',
        name: 'John Doe',
        email: 'test@powergym.com',
        joinDate: '2024-01-15',
        fitnessLevel: 'intermediate',
        goals: ['Lose weight', 'Build muscle', 'Improve cardio']
      });
      return true;
    }
    return false;
  };

  const register = async (name: string, email: string, password: string, fitnessLevel: string): Promise<boolean> => {
    // Simulate API call
    setUser({
      id: Date.now().toString(),
      name,
      email,
      joinDate: new Date().toISOString().split('T')[0],
      fitnessLevel: fitnessLevel as 'beginner' | 'intermediate' | 'advanced',
      goals: []
    });
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const value = {
    user,
    login,
    register,
    logout,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
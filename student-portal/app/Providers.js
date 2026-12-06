/*
"use client";

import { SessionProvider } from "next-auth/react";

export const AuthProvider = ({ children }) => {
  return <SessionProvider>{children}</SessionProvider>;
};

*/


'use client';

import { ThemeProvider } from 'next-themes';
import { SessionProvider } from 'next-auth/react';

export function Providers({ children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light">
      <SessionProvider>
        {children}
      </SessionProvider>
    </ThemeProvider>
  );
}


"use client"

import { signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"
import type { User } from "next-auth"
import { useTheme } from 'next-themes'
import { Sun, Moon } from 'lucide-react'
import React from 'react'

export function ThemeToggleButton() {
  const { theme, setTheme } = useTheme();
  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      aria-label="Alternar tema"
      className="ml-4 rounded-full p-2 bg-muted text-foreground border border-border hover:bg-primary/10 duration-150"
      type="button"
    >
      {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}

export function Header({ user }: { user?: User }) {
  return (
    <header className="bg-white dark:bg-slate-800 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">📋 Task Manager</h1>
          <p className="text-sm text-muted-foreground">Organize suas tarefas com eficiência</p>
        </div>
        <div className="flex items-center gap-4">
          {user && (
            <>
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
              <Button variant="outline" onClick={() => signOut({ redirectTo: "/login" })}>
                Sair
              </Button>
            </>
          )}
          <ThemeToggleButton />
        </div>
      </div>
    </header>
  )
}

import { create } from 'zustand'

type AuthStore = {
    email: string
    password: string
    remember: boolean
    message: string
    setEmail: (email: string) => void
    setPassword: (password: string) => void
    setRemember: (remember: boolean) => void
    setMessage: (message: string) => void
}

const savedEmail = localStorage.getItem('savedEmail') ?? ''

export const useAuthStore = create<AuthStore>((set) => ({
    email: savedEmail,
    password: '',
    remember: Boolean(savedEmail),
    message: '',
    setEmail: (email) => set({ email }),
    setPassword: (password) => set({ password }),
    setRemember: (remember) => set({ remember }),
    setMessage: (message) => set({ message }),
}))

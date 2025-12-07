"use server"

import bcrypt from "bcryptjs"
import { connectDB } from "@/lib/db"
import { User } from "@/lib/models"

export async function registerUser(name: string, email: string, password: string) {
  try {
    await connectDB()

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return { success: false, error: "Email já cadastrado" }
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = new User({
      name,
      email,
      password: hashedPassword,
    })

    await user.save()

    return { success: true }
  } catch (error) {
    console.error("[v0] Register error:", error)
    return { success: false, error: "Erro ao criar conta" }
  }
}

export async function loginUser(email: string, password: string) {
  try {
    await connectDB()

    const user = await User.findOne({ email }).select("+password")
    if (!user) {
      return { success: false, error: "Email ou senha incorretos" }
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      return { success: false, error: "Email ou senha incorretos" }
    }

    return { success: true, userId: user._id.toString() }
  } catch (error) {
    console.error("[v0] Login error:", error)
    return { success: false, error: "Erro ao fazer login" }
  }
}

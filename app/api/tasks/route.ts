import { connectDB } from "@/lib/db"
import { Task } from "@/lib/models"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
    }

    await connectDB()

    const tasks = await Task.find({ userId: session.user.id }).sort({ createdAt: -1 })

    return NextResponse.json(tasks)
  } catch (error) {
    console.error("[v0] GET tasks error:", error)
    return NextResponse.json({ error: "Erro ao buscar tarefas" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
    }

    const body = await request.json()
    const { title, description, priority } = body

    if (!title) {
      return NextResponse.json({ error: "Título é obrigatório" }, { status: 400 })
    }

    await connectDB()

    const task = new Task({
      title,
      description,
      priority,
      userId: session.user.id,
    })

    await task.save()

    return NextResponse.json(task, { status: 201 })
  } catch (error) {
    console.error("[v0] POST tasks error:", error)
    return NextResponse.json({ error: "Erro ao criar tarefa" }, { status: 500 })
  }
}

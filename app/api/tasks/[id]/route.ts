import { connectDB } from "@/lib/db"
import { Task } from "@/lib/models"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { type NextRequest, NextResponse } from "next/server"

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
    }

    const { id } = await params
    const body = await request.json()

    await connectDB()

    const task = await Task.findById(id)

    if (!task) {
      return NextResponse.json({ error: "Tarefa não encontrada" }, { status: 404 })
    }

    if (task.userId.toString() !== session.user.id) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
    }

    Object.assign(task, body)
    await task.save()

    return NextResponse.json(task)
  } catch (error) {
    console.error("[v0] PUT tasks error:", error)
    return NextResponse.json({ error: "Erro ao atualizar tarefa" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
    }

    const { id } = await params

    await connectDB()

    const task = await Task.findById(id)

    if (!task) {
      return NextResponse.json({ error: "Tarefa não encontrada" }, { status: 404 })
    }

    if (task.userId.toString() !== session.user.id) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
    }

    await Task.deleteOne({ _id: id })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] DELETE tasks error:", error)
    return NextResponse.json({ error: "Erro ao deletar tarefa" }, { status: 500 })
  }
}

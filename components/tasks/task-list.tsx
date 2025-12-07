"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TaskItem } from "./task-item"
import { Empty, EmptyContent, EmptyDescription, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { useState } from "react"

interface Task {
  _id: string
  title: string
  description: string
  completed: boolean
  priority: "low" | "medium" | "high"
  createdAt: string
  updatedAt: string
}

export function TaskList({
  tasks,
  setTasks,
}: {
  tasks: Task[] | undefined
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>
}) {
  const [error, setError] = useState("")
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all")

  const safeTasks = tasks || [] // ✅ garante que sempre seja array

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/tasks/${id}`, { method: "DELETE" })

      if (!response.ok) {
        throw new Error("Erro ao deletar tarefa")
      }

      setTasks(safeTasks.filter((t) => t._id !== id))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao deletar tarefa")
      console.error("[v0] Delete task error:", err)
    }
  }

  const handleToggle = async (task: Task) => {
    try {
      const response = await fetch(`/api/tasks/${task._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !task.completed }),
      })

      if (!response.ok) {
        throw new Error("Erro ao atualizar tarefa")
      }

      setTasks(
        safeTasks.map((t) =>
          t._id === task._id ? { ...t, completed: !t.completed } : t
        )
      )
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao atualizar tarefa")
      console.error("[v0] Toggle task error:", err)
    }
  }

  const filteredTasks = safeTasks.filter((task) => {
    if (filter === "active") return !task.completed
    if (filter === "completed") return task.completed
    return true
  })

  if (error) {
    return (
      <Card className="border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20">
        <CardContent className="pt-6">
          <p className="text-red-800 dark:text-red-200">{error}</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {/* Botões de filtro */}
      <div className="flex gap-2">
        <Button
          variant={filter === "all" ? "default" : "outline"}
          onClick={() => setFilter("all")}
          size="sm"
        >
          Todas ({safeTasks.length})
        </Button>
        <Button
          variant={filter === "active" ? "default" : "outline"}
          onClick={() => setFilter("active")}
          size="sm"
        >
          Ativas ({safeTasks.filter((t) => !t.completed).length})
        </Button>
        <Button
          variant={filter === "completed" ? "default" : "outline"}
          onClick={() => setFilter("completed")}
          size="sm"
        >
          Concluídas ({safeTasks.filter((t) => t.completed).length})
        </Button>
      </div>

      {/* Lista de tarefas ou estado vazio */}
      {filteredTasks.length === 0 ? (
        <Empty className="border border-dashed border-slate-300 dark:border-slate-600">
          <EmptyContent>
            <EmptyMedia variant="icon">
              <span className="text-2xl">📝</span>
            </EmptyMedia>
            <EmptyTitle>
              {filter === "completed"
                ? "Nenhuma tarefa concluída"
                : "Nenhuma tarefa encontrada"}
            </EmptyTitle>
            <EmptyDescription>
              {filter === "all"
                ? "Crie sua primeira tarefa usando o formulário ao lado!"
                : "Crie uma nova tarefa"}
            </EmptyDescription>
          </EmptyContent>
        </Empty>
      ) : (
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <TaskItem
              key={task._id}
              task={task}
              onToggle={() => handleToggle(task)}
              onDelete={() => handleDelete(task._id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

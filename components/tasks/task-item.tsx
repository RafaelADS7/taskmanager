"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { EditTaskModal } from "./edit-task-modal"

interface TaskItemProps {
  task: {
    _id: string
    title: string
    description: string
    completed: boolean
    priority: "low" | "medium" | "high"
    createdAt: string
  }
  onToggle: () => void
  onDelete: () => void
  onRefresh: () => void
}

export function TaskItem({ task, onToggle, onDelete, onRefresh }: TaskItemProps) {
  const [editOpen, setEditOpen] = useState(false)

  const priorityColors = {
    low: "text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20",
    medium: "text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/20",
    high: "text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20",
  }

  const priorityLabels = {
    low: "Baixa",
    medium: "Média",
    high: "Alta",
  }

  const priorityEmoji = {
    low: "🟢",
    medium: "🟡",
    high: "🔴",
  }

  return (
    <>
      <Card className={task.completed ? "opacity-60" : ""}>
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <Checkbox checked={task.completed} onCheckedChange={onToggle} className="mt-1" />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <h3 className={`font-semibold ${task.completed ? "line-through text-muted-foreground" : ""}`}>
                  {task.title}
                </h3>
                <span className={`px-2 py-1 text-xs font-medium rounded ${priorityColors[task.priority]}`}>
                  {priorityEmoji[task.priority]} {priorityLabels[task.priority]}
                </span>
              </div>
              {task.description && (
                <p
                  className={`text-sm ${task.completed ? "line-through text-muted-foreground" : "text-muted-foreground"}`}
                >
                  {task.description}
                </p>
              )}
              <p className="text-xs text-muted-foreground mt-2">
                {new Date(task.createdAt).toLocaleDateString("pt-BR")}
              </p>
            </div>
            <div className="flex gap-2 shrink-0">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setEditOpen(true)}
                className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20"
              >
                ✏️
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={onDelete}
                className="text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
              >
                🗑️
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <EditTaskModal task={task} open={editOpen} onOpenChange={setEditOpen} onSave={onRefresh} />
    </>
  )
}

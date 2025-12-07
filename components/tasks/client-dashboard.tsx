"use client"

import { useState, useEffect } from "react"
import { TaskForm } from "./task-form"
import { TaskList } from "./task-list"

interface Task {
  _id: string
  title: string
  description: string
  completed: boolean
  priority: "low" | "medium" | "high"
  createdAt: string
  updatedAt: string
}

export default function ClientDashboard() {
  const [tasks, setTasks] = useState<Task[]>([])

  const fetchTasks = async () => {
    const response = await fetch("/api/tasks")
    const data = await response.json()
    setTasks(data)
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1">
        <TaskForm onCreated={(task) => setTasks((prev) => [...prev, task])} />
      </div>
      <div className="lg:col-span-2">
        <TaskList tasks={tasks} setTasks={setTasks} />
      </div>
    </div>
  )
}

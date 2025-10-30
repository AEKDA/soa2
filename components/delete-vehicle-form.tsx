"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, Trash2 } from "lucide-react"
import {base_vechicle_url} from "@/components/consts"

export function DeleteVehicleForm() {
  const [id, setId] = useState("")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)

    try {
      const response = await fetch(`${base_vechicle_url}/vehicles/${id}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("Транспортное средство не найдено")
        }
        throw new Error(`Ошибка: ${response.status}`)
      }

      setSuccess(true)
      setId("")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Произошла ошибка при удалении транспортного средства")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Удалить транспортное средство</CardTitle>
        <CardDescription>Введите ID транспортного средства для удаления</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="id">ID транспортного средства</Label>
            <Input
              id="id"
              type="number"
              min="1"
              value={id}
              onChange={(e) => setId(e.target.value)}
              placeholder="Введите ID"
              required
            />
          </div>

          <Button type="submit" disabled={loading} variant="destructive" className="w-full md:w-auto">
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Удаление...
              </>
            ) : (
              <>
                <Trash2 className="mr-2 h-4 w-4" />
                Удалить транспортное средство
              </>
            )}
          </Button>

          {success && (
            <div className="p-4 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-md">
              <p className="text-green-800 dark:text-green-200 font-medium">Транспортное средство успешно удалено!</p>
            </div>
          )}

          {error && (
            <div className="p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-md">
              <p className="text-red-800 dark:text-red-200 font-medium">Ошибка: {error}</p>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  )
}

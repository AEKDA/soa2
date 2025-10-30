"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2 } from "lucide-react"
import {base_vechicle_url} from "@/components/consts"

export function SumEnginePowerForm() {
  const [loading, setLoading] = useState(false)
  const [sum, setSum] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSum(null)

    try {
      const response = await fetch(`${base_vechicle_url}/vehicles/sum-engine-power`)

      if (!response.ok) {
        throw new Error(`Ошибка: ${response.status}`)
      }

      const data = await response.json()
      setSum(data.sum)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Произошла ошибка при получении данных")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Сумма мощности двигателей</CardTitle>
          <CardDescription>Получить суммарную мощность всех транспортных средств</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Button type="submit" disabled={loading} className="w-full md:w-auto">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Загрузка...
                </>
              ) : (
                "Получить сумму мощности"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {error && (
        <Card className="border-destructive">
          <CardContent className="pt-6">
            <p className="text-destructive font-medium">Ошибка: {error}</p>
          </CardContent>
        </Card>
      )}

      {sum !== null && (
        <Card>
          <CardHeader>
            <CardTitle>Результат</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Суммарная мощность двигателей</p>
              <p className="text-4xl font-bold text-primary">{sum}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

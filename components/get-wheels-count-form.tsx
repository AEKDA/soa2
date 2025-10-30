"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2 } from "lucide-react"
import {base_shop_url} from "@/components/consts"

interface WheelsData {
  vehicleId: number
  wheelsCount: number
}

export function GetWheelsCountForm() {
  const [vehicleId, setVehicleId] = useState("")
  const [loading, setLoading] = useState(false)
  const [wheelsData, setWheelsData] = useState<WheelsData | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setWheelsData(null)

    try {
      const response = await fetch(`${base_shop_url}/get-wheels-count/${vehicleId}`)

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("Транспортное средство не найдено")
        }
        throw new Error(`Ошибка: ${response.status}`)
      }

      const data = await response.json()
      setWheelsData(data)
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
          <CardTitle>Получить количество колес</CardTitle>
          <CardDescription>Узнать количество колес у транспортного средства по ID</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="vehicleId">ID транспортного средства</Label>
              <Input
                id="vehicleId"
                type="number"
                min="1"
                value={vehicleId}
                onChange={(e) => setVehicleId(e.target.value)}
                placeholder="Введите ID"
                required
              />
            </div>

            <Button type="submit" disabled={loading} className="w-full md:w-auto">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Загрузка...
                </>
              ) : (
                "Получить данные"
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

      {wheelsData && (
        <Card>
          <CardHeader>
            <CardTitle>Информация о колесах</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">ID транспортного средства</p>
                <p className="font-medium text-lg">{wheelsData.vehicleId}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Количество колес</p>
                <p className="font-medium text-lg">{wheelsData.wheelsCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

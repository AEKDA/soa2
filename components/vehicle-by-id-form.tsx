"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {base_vechicle_url} from "@/components/consts"

interface Vehicle {
  id: number
  name: string
  coordinates: {
    x: number
    y: number
  }
  creationDate: string
  enginePower: number
  type: "DRONE" | "SUBMARINE" | "SPACESHIP" | null
  fuelType: "KEROSENE" | "MANPOWER" | "ANTIMATTER"
}

const vehicleTypeLabels = {
  DRONE: "Дрон",
  SUBMARINE: "Подводная лодка",
  SPACESHIP: "Космический корабль",
}

const fuelTypeLabels = {
  KEROSENE: "Керосин",
  MANPOWER: "Ручная тяга",
  ANTIMATTER: "Антиматерия",
}

export function VehicleByIdForm() {
  const [id, setId] = useState("")
  const [loading, setLoading] = useState(false)
  const [vehicle, setVehicle] = useState<Vehicle | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setVehicle(null)

    try {
      const response = await fetch(`${base_vechicle_url}/vehicles/${id}`)

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("Транспортное средство не найдено")
        }
        throw new Error(`Ошибка: ${response.status}`)
      }

      const data = await response.json()
      setVehicle(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Произошла ошибка при загрузке данных")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Получить транспортное средство по ID</CardTitle>
          <CardDescription>Введите ID для получения информации о транспортном средстве</CardDescription>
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

      {vehicle && (
        <Card>
          <CardHeader>
            <CardTitle>Информация о транспортном средстве</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">ID</p>
                <p className="font-medium">{vehicle.id}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Название</p>
                <p className="font-medium">{vehicle.name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Координаты</p>
                <p className="font-medium">
                  X: {vehicle.coordinates.x}, Y: {vehicle.coordinates.y}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Дата создания</p>
                <p className="font-medium">{new Date(vehicle.creationDate).toLocaleDateString("ru-RU")}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Мощность двигателя</p>
                <p className="font-medium">{vehicle.enginePower}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Тип транспорта</p>
                <div className="mt-1">
                  {vehicle.type ? (
                    <Badge variant="secondary">{vehicleTypeLabels[vehicle.type]}</Badge>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Тип топлива</p>
                <div className="mt-1">
                  <Badge variant="outline">{fuelTypeLabels[vehicle.fuelType]}</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

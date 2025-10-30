"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2 } from "lucide-react"
import { VehiclesTable } from "@/components/vehicles-table"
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

export function FilterByFuelTypeForm() {
  const [fuelType, setFuelType] = useState<string>("")
  const [loading, setLoading] = useState(false)
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`${base_vechicle_url}/vehicles/filter/fuel-type/${fuelType}`)

      if (!response.ok) {
        throw new Error(`Ошибка: ${response.status}`)
      }

      const data = await response.json()
      setVehicles(data)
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
          <CardTitle>Фильтрация по типу топлива</CardTitle>
          <CardDescription>Найти транспортные средства с указанным типом топлива</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fuelType">Тип топлива</Label>
              <Select value={fuelType} onValueChange={setFuelType} required>
                <SelectTrigger id="fuelType">
                  <SelectValue placeholder="Выберите тип топлива" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="KEROSENE">Керосин</SelectItem>
                  <SelectItem value="MANPOWER">Ручная тяга</SelectItem>
                  <SelectItem value="ANTIMATTER">Антиматерия</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button type="submit" disabled={loading || !fuelType} className="w-full md:w-auto">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Поиск...
                </>
              ) : (
                "Найти"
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

      {vehicles.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Результаты ({vehicles.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <VehiclesTable vehicles={vehicles} />
          </CardContent>
        </Card>
      )}

      {!loading && !error && vehicles.length === 0 && fuelType && (
        <Card>
          <CardContent className="pt-6">
            <p className="text-muted-foreground text-center">Транспортные средства не найдены</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

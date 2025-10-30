"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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

export function VehiclesForm() {
  const [page, setPage] = useState("1")
  const [size, setSize] = useState("20")
  const [sort, setSort] = useState("id") // Updated default value to 'id'
  const [loading, setLoading] = useState(false)
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      // Построение URL с параметрами
      const params = new URLSearchParams()
      if (page) params.append("page", page)
      if (size) params.append("size", size)
      if (sort) params.append("sort", sort)

      // Замените на ваш реальный API endpoint
      const apiUrl = `${base_vechicle_url}/vehicles?${params.toString()}`

      const response = await fetch(apiUrl)

      if (!response.ok) {
        throw new Error(`Ошибка: ${response.status} ${response.statusText}`)
      }

      const data = await response.json()
      setVehicles(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Произошла ошибка при загрузке данных")
      console.error("Ошибка при получении данных:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Получить список транспортных средств</CardTitle>
          <CardDescription>Введите параметры для фильтрации и сортировки данных</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="page">Номер страницы</Label>
                <Input
                  id="page"
                  type="number"
                  min="1"
                  value={page}
                  onChange={(e) => setPage(e.target.value)}
                  placeholder="1"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="size">Размер страницы</Label>
                <Input
                  id="size"
                  type="number"
                  min="1"
                  max="100"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  placeholder="20"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sort">Сортировка</Label>
                <Select value={sort} onValueChange={setSort}>
                  <SelectTrigger id="sort">
                    <SelectValue placeholder="Выберите поле" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="id">ID</SelectItem>
                    <SelectItem value="name">Название</SelectItem>
                    <SelectItem value="creationDate">Дата создания</SelectItem>
                    <SelectItem value="enginePower">Мощность двигателя</SelectItem>
                    <SelectItem value="type">Тип</SelectItem>
                    <SelectItem value="fuelType">Тип топлива</SelectItem>
                    <SelectItem value="coordinates_x">Координата X</SelectItem>
                    <SelectItem value="coordinates_y">Координата Y</SelectItem>
                  </SelectContent>
                </Select>
              </div>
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
    </div>
  )
}

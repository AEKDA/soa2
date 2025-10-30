"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2 } from "lucide-react"
import {base_vechicle_url} from "@/components/consts"

export function UpdateVehicleForm() {
  const [id, setId] = useState("")
  const [name, setName] = useState("")
  const [coordinateX, setCoordinateX] = useState("")
  const [coordinateY, setCoordinateY] = useState("")
  const [enginePower, setEnginePower] = useState("")
  const [type, setType] = useState<string>("")
  const [fuelType, setFuelType] = useState<string>("")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)

    try {
      const vehicleData = {
        name,
        coordinates: {
          x: Number(coordinateX),
          y: Number(coordinateY),
        },
        enginePower: Number(enginePower),
        type: type || null,
        fuelType,
      }

      const response = await fetch(`${base_vechicle_url}/vehicles/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(vehicleData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || `Ошибка: ${response.status}`)
      }

      setSuccess(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Произошла ошибка при обновлении транспортного средства")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Обновить транспортное средство</CardTitle>
        <CardDescription>Введите ID и новые данные для обновления транспортного средства</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="id">ID транспортного средства *</Label>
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

          <div className="space-y-2">
            <Label htmlFor="name">Название *</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Введите название"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="coordinateX">Координата X *</Label>
              <Input
                id="coordinateX"
                type="number"
                step="any"
                value={coordinateX}
                onChange={(e) => setCoordinateX(e.target.value)}
                placeholder="0"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="coordinateY">Координата Y *</Label>
              <Input
                id="coordinateY"
                type="number"
                step="any"
                value={coordinateY}
                onChange={(e) => setCoordinateY(e.target.value)}
                placeholder="0"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="enginePower">Мощность двигателя *</Label>
            <Input
              id="enginePower"
              type="number"
              step="any"
              min="0"
              value={enginePower}
              onChange={(e) => setEnginePower(e.target.value)}
              placeholder="0"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="type">Тип транспорта</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger id="type">
                <SelectValue placeholder="Выберите тип (необязательно)" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="DRONE">Дрон</SelectItem>
                <SelectItem value="SUBMARINE">Подводная лодка</SelectItem>
                <SelectItem value="SPACESHIP">Космический корабль</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="fuelType">Тип топлива *</Label>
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

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Обновление...
              </>
            ) : (
              "Обновить транспортное средство"
            )}
          </Button>

          {success && (
            <div className="p-4 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-md">
              <p className="text-green-800 dark:text-green-200 font-medium">Транспортное средство успешно обновлено!</p>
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

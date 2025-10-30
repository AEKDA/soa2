import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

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

interface VehiclesTableProps {
  vehicles: Vehicle[]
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

export function VehiclesTable({ vehicles }: VehiclesTableProps) {
  return (
    <div className="rounded-md border border-border overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">ID</TableHead>
              <TableHead>Название</TableHead>
              <TableHead>Координаты</TableHead>
              <TableHead>Дата создания</TableHead>
              <TableHead className="text-right">Мощность</TableHead>
              <TableHead>Тип</TableHead>
              <TableHead>Топливо</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {vehicles.map((vehicle) => (
              <TableRow key={vehicle.id}>
                <TableCell className="font-medium">{vehicle.id}</TableCell>
                <TableCell>{vehicle.name}</TableCell>
                <TableCell>
                  <span className="text-sm text-muted-foreground">
                    X: {vehicle.coordinates.x}, Y: {vehicle.coordinates.y}
                  </span>
                </TableCell>
                <TableCell>{new Date(vehicle.creationDate).toLocaleDateString("ru-RU")}</TableCell>
                <TableCell className="text-right">{vehicle.enginePower}</TableCell>
                <TableCell>
                  {vehicle.type ? (
                    <Badge variant="secondary">{vehicleTypeLabels[vehicle.type]}</Badge>
                  ) : (
                    <span className="text-muted-foreground text-sm">—</span>
                  )}
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{fuelTypeLabels[vehicle.fuelType]}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

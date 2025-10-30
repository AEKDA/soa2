"use client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { VehiclesForm } from "@/components/vehicles-form"
import { CreateVehicleForm } from "@/components/create-vehicle-form"
import { VehicleByIdForm } from "@/components/vehicle-by-id-form"
import { UpdateVehicleForm } from "@/components/update-vehicle-form"
import { DeleteVehicleForm } from "@/components/delete-vehicle-form"
import { SumEnginePowerForm } from "@/components/sum-engine-power-form"
import { FilterByNameForm } from "@/components/filter-by-name-form"
import { FilterByFuelTypeForm } from "@/components/filter-by-fuel-type-form"
import { SearchByEnginePowerForm } from "@/components/search-by-engine-power-form"
import { AddWheelsForm } from "@/components/add-wheels-form"
import { GetWheelsCountForm } from "@/components/get-wheels-count-form"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-foreground">Управление транспортом</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="list" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:grid-cols-6 mb-8">
            <TabsTrigger value="list">Список</TabsTrigger>
            <TabsTrigger value="create">Создать</TabsTrigger>
            <TabsTrigger value="get">Получить</TabsTrigger>
            <TabsTrigger value="update">Обновить</TabsTrigger>
            <TabsTrigger value="delete">Удалить</TabsTrigger>
            <TabsTrigger value="sum">Сумма мощности</TabsTrigger>
            <TabsTrigger value="filter-name">Фильтр по имени</TabsTrigger>
            <TabsTrigger value="filter-fuel">Фильтр по топливу</TabsTrigger>
            <TabsTrigger value="search-power">Поиск по мощности</TabsTrigger>
            <TabsTrigger value="add-wheels">Добавить колеса</TabsTrigger>
            <TabsTrigger value="wheels-count">Количество колес</TabsTrigger>
          </TabsList>

          <TabsContent value="list" className="space-y-4">
            <VehiclesForm />
          </TabsContent>

          <TabsContent value="create" className="space-y-4">
            <CreateVehicleForm />
          </TabsContent>

          <TabsContent value="get" className="space-y-4">
            <VehicleByIdForm />
          </TabsContent>

          <TabsContent value="update" className="space-y-4">
            <UpdateVehicleForm />
          </TabsContent>

          <TabsContent value="delete" className="space-y-4">
            <DeleteVehicleForm />
          </TabsContent>

          <TabsContent value="sum" className="space-y-4">
            <SumEnginePowerForm />
          </TabsContent>

          <TabsContent value="filter-name" className="space-y-4">
            <FilterByNameForm />
          </TabsContent>

          <TabsContent value="filter-fuel" className="space-y-4">
            <FilterByFuelTypeForm />
          </TabsContent>

          <TabsContent value="search-power" className="space-y-4">
            <SearchByEnginePowerForm />
          </TabsContent>

          <TabsContent value="add-wheels" className="space-y-4">
            <AddWheelsForm />
          </TabsContent>

          <TabsContent value="wheels-count" className="space-y-4">
            <GetWheelsCountForm />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

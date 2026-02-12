"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AddEquipmentDialog } from "@/components/add-equipment-dialog"
import { calculateMaintenanceStatus } from "@/lib/maintenance"
import { Check, Waves, Wrench } from "lucide-react"

// Mock data
const mockTanks = [
  { id: 1, name: "Reef Tank 90G" },
  { id: 2, name: "Nano Cube 20G" }
]

const mockEquipment = [
  {
    id: 1,
    name: "Red Sea ReefMat",
    brand: "Red Sea",
    installDate: "2024-01-15",
    cycleDays: 30,
    lastMaintenanceDate: "2024-01-20"
  },
  {
    id: 2,
    name: "Vectra M2 Return Pump",
    brand: "EcoTech Marine",
    installDate: "2023-11-10",
    cycleDays: 90,
    lastMaintenanceDate: "2023-11-10"
  },
  {
    id: 3,
    name: "Tunze 9004 Skimmer",
    brand: "Tunze",
    installDate: "2023-12-05",
    cycleDays: 14,
    lastMaintenanceDate: "2024-02-05"
  },
  {
    id: 4,
    name: "AI Prime 16HD",
    brand: "AquaIllumination",
    installDate: "2024-01-01",
    cycleDays: 180,
    lastMaintenanceDate: "2024-01-01"
  }
]

export default function DashboardPage() {
  const pendingMaintenance = mockEquipment.filter(e => {
    const status = calculateMaintenanceStatus(e.lastMaintenanceDate, e.cycleDays)
    return status.status !== 'good'
  }).length

  return (
    <div className="container mx-auto p-8 space-y-8">
      {/* Header Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="glow-card bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Tanks
            </CardTitle>
            <Waves className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{mockTanks.length}</div>
            <p className="text-xs text-muted-foreground">
              Active ecosystems
            </p>
          </CardContent>
        </Card>
        <Card className="glow-card bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Pending Maintenance
            </CardTitle>
            <Wrench className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{pendingMaintenance}</div>
            <p className="text-xs text-muted-foreground">
              Tasks require attention
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight text-foreground glow-text">Your Equipment</h2>
        <AddEquipmentDialog />
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockEquipment.map((item) => {
          const status = calculateMaintenanceStatus(item.lastMaintenanceDate, item.cycleDays)
          
          return (
            <Card key={item.id} className="bg-card border-border hover:border-primary/50 transition-colors group">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg font-semibold text-foreground">
                      {item.name}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">{item.brand}</p>
                  </div>
                  <div className="relative h-12 w-12 flex items-center justify-center">
                    {/* Circular Progress (Simple SVG implementation) */}
                    <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36">
                      {/* Background Circle */}
                      <path
                        className="text-muted"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                      />
                      {/* Progress Circle */}
                      <path
                        className={status.color.replace('bg-', 'text-')}
                        strokeDasharray={`${status.percentage}, 100`}
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                      />
                    </svg>
                    <span className="absolute text-xs font-medium text-foreground">
                      {status.percentage}%
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mt-4">
                  <div className="text-sm">
                    <p className="text-muted-foreground">Next Due:</p>
                    <p className={status.remainingDays < 0 ? "text-destructive font-bold" : "text-foreground"}>
                      {status.remainingDays < 0 
                        ? `${Math.abs(status.remainingDays)} days overdue` 
                        : `${status.remainingDays} days left`}
                    </p>
                  </div>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="hover:bg-primary hover:text-primary-foreground border-primary/20"
                    onClick={() => console.log(`Marked ${item.name} as done`)}
                  >
                    <Check className="mr-2 h-3 w-3" /> Mark Done
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

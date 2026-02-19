"use client"

import { useState } from "react"
import { DollarSign, Filter, ChevronRight, User } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"

export default function Dashboard() {
  const [growerFilter, setGrowerFilter] = useState<string | null>(null)

  // Mock data for demonstration
  const salesTotal = growerFilter ? "$45,678.90" : "$123,456.78"

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b bg-background">
        <div className="flex h-16 items-center px-4 gap-4">
          <h1 className="text-xl font-bold">FA Enable</h1>
          <div className="ml-auto flex items-center gap-4">
            <Select value={growerFilter || ""} onValueChange={(value) => setGrowerFilter(value || null)}>
              <SelectTrigger className="w-[240px]">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  <SelectValue placeholder="Filter by Grower" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Growers</SelectItem>
                <SelectItem value="grower1">Grower A Farms</SelectItem>
                <SelectItem value="grower2">Grower B Agriculture</SelectItem>
                <SelectItem value="grower3">Grower C Producers</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
          </div>
        </div>
        {growerFilter && (
          <div className="bg-muted/40 px-4 py-2">
            <Badge variant="outline" className="text-sm">
              Filtered:{" "}
              {growerFilter === "grower1"
                ? "Grower A Farms"
                : growerFilter === "grower2"
                  ? "Grower B Agriculture"
                  : "Grower C Producers"}
              <button className="ml-2 hover:text-destructive" onClick={() => setGrowerFilter(null)}>
                ×
              </button>
            </Badge>
          </div>
        )}
      </header>

      {/* Main Dashboard Content */}
      <main className="flex-1 p-4 md:p-6 space-y-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Year to Date Tile - Featured Large Tile */}
          <Card className="col-span-full md:col-span-2 lg:col-span-1 hover:bg-accent/10 cursor-pointer transition-colors">
            <Link href="/year-to-date">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-xl font-bold">Year to Date</CardTitle>
                <DollarSign className="h-6 w-6 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{salesTotal}</div>
                <p className="text-sm text-muted-foreground mt-1">
                  {growerFilter ? "This grower's total purchases" : "Total sales across all categories"}
                </p>
              </CardContent>
              <CardFooter className="pt-0">
                <Button variant="ghost" className="p-0 h-auto hover:bg-transparent hover:underline">
                  View details <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </CardFooter>
            </Link>
          </Card>

          {/* Other Dashboard Tiles (for context) */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-md">Monthly Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{growerFilter ? "$5,231.45" : "$14,234.56"}</div>
              <p className="text-xs text-muted-foreground">vs. $12,845.23 last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-md">Top Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Seed</span>
                  <span className="text-sm font-medium">{growerFilter ? "$21,456.78" : "$58,234.56"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Chemical</span>
                  <span className="text-sm font-medium">{growerFilter ? "$12,345.67" : "$32,567.89"}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-md">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="text-sm">Seed order processed - {growerFilter ? "Grower A" : "Grower F"}</div>
                <div className="text-sm">Chemical delivery - {growerFilter ? "Grower A" : "Grower G"}</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

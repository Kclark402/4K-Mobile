"use client"

import { useState } from "react"
import {
  ArrowLeft,
  DollarSign,
  Filter,
  ChevronDown,
  ChevronUp,
  CloudRain,
  Wheat,
  Package,
  Leaf,
  MoreHorizontal,
  Download,
  User,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"

export default function YearToDateDetailPage() {
  const [growerFilter, setGrowerFilter] = useState<string | null>(null)

  // Mock data for demonstration
  const categories = [
    {
      name: "Chemical",
      icon: <CloudRain className="h-5 w-5" />,
      total: growerFilter ? 12345.67 : 32567.89,
      items: [
        { name: "Herbicide A", quantity: 5, unit: "Gallons", price: 120.5, total: 602.5 },
        { name: "Fungicide B", quantity: 3, unit: "Gallons", price: 250.3, total: 750.9 },
        { name: "Insecticide C", quantity: 10, unit: "Pounds", price: 68.75, total: 687.5 },
        { name: "Herbicide X", quantity: 12, unit: "Gallons", price: 85.25, total: 1023.0 },
        { name: "Growth Regulator", quantity: 8, unit: "Quarts", price: 42.35, total: 338.8 },
      ],
    },
    {
      name: "Fertilizer",
      icon: <Leaf className="h-5 w-5" />,
      total: growerFilter ? 8976.54 : 21456.78,
      items: [
        { name: "Nitrogen 46-0-0", quantity: 2, unit: "Tons", price: 1200.0, total: 2400.0 },
        { name: "NPK 10-10-10", quantity: 5, unit: "Tons", price: 850.5, total: 4252.5 },
        { name: "Micronutrient Mix", quantity: 10, unit: "Bags", price: 65.45, total: 654.5 },
      ],
    },
    {
      name: "Seed",
      icon: <Wheat className="h-5 w-5" />,
      total: growerFilter ? 21456.78 : 58234.56,
      items: [
        { name: "Corn Hybrid XYZ", quantity: 50, unit: "Bags", price: 245.5, total: 12275.0 },
        { name: "Soybean Variety ABC", quantity: 30, unit: "Bags", price: 185.75, total: 5572.5 },
        { name: "Wheat Seed Premium", quantity: 25, unit: "Bags", price: 120.3, total: 3007.5 },
      ],
    },
    {
      name: "Feed",
      icon: <Package className="h-5 w-5" />,
      total: growerFilter ? 2345.67 : 8765.43,
      items: [
        { name: "Cattle Feed Mix", quantity: 20, unit: "Bags", price: 45.5, total: 910.0 },
        { name: "Poultry Feed", quantity: 15, unit: "Bags", price: 38.75, total: 581.25 },
      ],
    },
    {
      name: "Miscellaneous",
      icon: <MoreHorizontal className="h-5 w-5" />,
      total: growerFilter ? 554.24 : 2432.12,
      items: [
        { name: "Irrigation Supplies", quantity: 1, unit: "Set", price: 350.0, total: 350.0 },
        { name: "Field Markers", quantity: 100, unit: "Units", price: 1.25, total: 125.0 },
      ],
    },
  ]

  const totalSales = categories.reduce((sum, category) => sum + category.total, 0).toFixed(2)

  // State for expanded category sections
  const [expandedCategories, setExpandedCategories] = useState<string[]>([])

  const toggleCategory = (categoryName: string) => {
    setExpandedCategories((prev) =>
      prev.includes(categoryName) ? prev.filter((name) => name !== categoryName) : [...prev, categoryName],
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b bg-background">
        <div className="flex h-16 items-center px-4 gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">Year to Date Sales</h1>
          <div className="ml-auto flex items-center gap-4">
            <Select value={growerFilter || "all"} onValueChange={(value) => setGrowerFilter(value || null)}>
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

      {/* Summary Card */}
      <div className="p-4 md:p-6">
        <Card className="mb-6">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-xl">Year to Date Summary</CardTitle>
              <CardDescription>
                {growerFilter ? "Purchases by this grower" : "Total sales across all customers"}
              </CardDescription>
            </div>
            <DollarSign className="h-6 w-6 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              ${Number(totalSales).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="mt-4 space-y-2">
              <Button variant="outline" size="sm" className="mr-2">
                <Download className="mr-2 h-4 w-4" /> Export Data
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Categories Breakdown */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Categories Breakdown</h2>

          {categories.map((category) => (
            <Collapsible
              key={category.name}
              open={expandedCategories.includes(category.name)}
              onOpenChange={() => toggleCategory(category.name)}
              className="border rounded-lg overflow-hidden"
            >
              <CollapsibleTrigger className="flex w-full items-center justify-between p-4 hover:bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border bg-background">
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="font-medium">{category.name}</h3>
                    <p className="text-sm text-muted-foreground">{category.items.length} items</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-medium">
                    ${category.total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                  {expandedCategories.includes(category.name) ? (
                    <ChevronUp className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="p-4 pt-0 border-t">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="py-2 px-2 text-left font-medium">Item</th>
                          <th className="py-2 px-2 text-right font-medium">Quantity</th>
                          <th className="py-2 px-2 text-right font-medium">Unit</th>
                          <th className="py-2 px-2 text-right font-medium">Price/Unit</th>
                          <th className="py-2 px-2 text-right font-medium">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {category.items.map((item, index) => (
                          <tr key={index} className="border-b last:border-0">
                            <td className="py-2 px-2">{item.name}</td>
                            <td className="py-2 px-2 text-right">{item.quantity}</td>
                            <td className="py-2 px-2 text-right">{item.unit}</td>
                            <td className="py-2 px-2 text-right">${item.price.toFixed(2)}</td>
                            <td className="py-2 px-2 text-right font-medium">${item.total.toFixed(2)}</td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr>
                          <td colSpan={4} className="py-2 px-2 text-right font-medium">
                            Category Total
                          </td>
                          <td className="py-2 px-2 text-right font-bold">${category.total.toFixed(2)}</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { usePriceChart } from "@/hooks/use-price-chart"
import { formatCurrency } from "@/lib/utils"

interface PriceChartProps {
  coinId: string
}

type TimeRange = "1" | "7" | "30" | "90"

const timeRanges = [
  { value: "1" as TimeRange, label: "24H" },
  { value: "7" as TimeRange, label: "7D" },
  { value: "30" as TimeRange, label: "30D" },
  { value: "90" as TimeRange, label: "90D" },
]

export function PriceChart({ coinId }: PriceChartProps) {
  const [selectedRange, setSelectedRange] = useState<TimeRange>("7")
  const { data, loading, error } = usePriceChart(coinId, selectedRange)

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex space-x-2">
          {timeRanges.map((range) => (
            <Skeleton key={range.value} className="h-9 w-12" />
          ))}
        </div>
        <Skeleton className="h-80 w-full" />
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="space-y-4">
        <div className="flex space-x-2">
          {timeRanges.map((range) => (
            <Button
              key={range.value}
              variant={selectedRange === range.value ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedRange(range.value)}
            >
              {range.label}
            </Button>
          ))}
        </div>
        <div className="h-80 flex items-center justify-center text-muted-foreground">Failed to load chart data</div>
      </div>
    )
  }

  const chartData = data.prices.map(([timestamp, price]: [number, number]) => ({
    timestamp,
    price,
    date: new Date(timestamp).toLocaleDateString(),
  }))

  return (
    <div className="space-y-4">
      <div className="flex space-x-2">
        {timeRanges.map((range) => (
          <Button
            key={range.value}
            variant={selectedRange === range.value ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedRange(range.value)}
          >
            {range.label}
          </Button>
        ))}
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
            <YAxis
              tick={{ fontSize: 12 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => formatCurrency(value, true)}
            />
            <Tooltip
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-background border rounded-lg p-3 shadow-lg">
                      <p className="text-sm text-muted-foreground">{label}</p>
                      <p className="text-sm font-medium">Price: {formatCurrency(payload[0].value as number)}</p>
                    </div>
                  )
                }
                return null
              }}
            />
            <Line
              type="monotone"
              dataKey="price"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, stroke: "hsl(var(--primary))", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

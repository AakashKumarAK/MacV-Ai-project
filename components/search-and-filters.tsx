"use client"

import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"

interface SearchAndFiltersProps {
  searchTerm: string
  onSearchChange: (value: string) => void
  sortBy: "market_cap" | "volume_24h" | "price_change_percentage_24h"
  onSortByChange: (value: "market_cap" | "volume_24h" | "price_change_percentage_24h") => void
  sortOrder: "asc" | "desc"
  onSortOrderChange: (value: "asc" | "desc") => void
  priceChangeFilter: "all" | "positive" | "negative"
  onPriceChangeFilterChange: (value: "all" | "positive" | "negative") => void
}

export function SearchAndFilters({
  searchTerm,
  onSearchChange,
  sortBy,
  onSortByChange,
  sortOrder,
  onSortOrderChange,
  priceChangeFilter,
  onPriceChangeFilterChange,
}: SearchAndFiltersProps) {
  return (
    <Card className="mb-6">
      <CardContent className="p-6">
        <div className="flex flex-col space-y-4 md:flex-row md:space-y-0 md:space-x-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search cryptocurrencies..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="flex flex-col space-y-2 md:flex-row md:space-y-0 md:space-x-2">
            <Select value={sortBy} onValueChange={onSortByChange}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="market_cap">Market Cap</SelectItem>
                <SelectItem value="volume_24h">24h Volume</SelectItem>
                <SelectItem value="price_change_percentage_24h">24h Change</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortOrder} onValueChange={onSortOrderChange}>
              <SelectTrigger className="w-full md:w-[120px]">
                <SelectValue placeholder="Order" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="desc">High to Low</SelectItem>
                <SelectItem value="asc">Low to High</SelectItem>
              </SelectContent>
            </Select>

            <Select value={priceChangeFilter} onValueChange={onPriceChangeFilterChange}>
              <SelectTrigger className="w-full md:w-[140px]">
                <SelectValue placeholder="24h Change" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="positive">Gainers</SelectItem>
                <SelectItem value="negative">Losers</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

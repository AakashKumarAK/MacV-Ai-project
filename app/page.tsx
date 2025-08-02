"use client"

import { useState, useMemo } from "react"
import { MarketTable } from "@/components/market-table"
import { SearchAndFilters } from "@/components/search-and-filters"
import { Pagination } from "@/components/pagination"
import { useCoins } from "@/hooks/use-coins"
import { useDebounce } from "@/hooks/use-debounce"
import type { Coin } from "@/types/coin"

export default function HomePage() {
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState<"market_cap" | "volume_24h" | "price_change_percentage_24h">("market_cap")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")
  const [priceChangeFilter, setPriceChangeFilter] = useState<"all" | "positive" | "negative">("all")

  const debouncedSearchTerm = useDebounce(searchTerm, 300)
  const { data: coins, loading, error } = useCoins(currentPage)

  const filteredAndSortedCoins = useMemo(() => {
    if (!coins) return []

    let filtered = coins.filter(
      (coin: Coin) =>
        coin.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(debouncedSearchTerm.toLowerCase()),
    )

    // Apply price change filter
    if (priceChangeFilter === "positive") {
      filtered = filtered.filter((coin: Coin) => coin.price_change_percentage_24h > 0)
    } else if (priceChangeFilter === "negative") {
      filtered = filtered.filter((coin: Coin) => coin.price_change_percentage_24h < 0)
    }

    // Sort coins
    filtered.sort((a: Coin, b: Coin) => {
      const aValue = a[sortBy as keyof Coin]
      const bValue = b[sortBy as keyof Coin]

      if (sortOrder === "asc") {
        return aValue - bValue
      } else {
        return bValue - aValue
      }
    })

    return filtered
  }, [coins, debouncedSearchTerm, sortBy, sortOrder, priceChangeFilter])

  const totalPages = 100 // This allows pagination through many pages of 50 coins each

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Cryptocurrency Markets</h1>
        <p className="text-muted-foreground mt-2">
          Track the latest cryptocurrency prices, market caps, and trading volumes
        </p>
      </div>

      <SearchAndFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        sortBy={sortBy}
        onSortByChange={setSortBy}
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
        priceChangeFilter={priceChangeFilter}
        onPriceChangeFilterChange={setPriceChangeFilter}
      />

      <MarketTable coins={filteredAndSortedCoins} loading={loading} error={error} currentPage={currentPage} />

      {!loading && !error && filteredAndSortedCoins.length > 0 && (
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
      )}
    </div>
  )
}

"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Star, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MarketTable } from "@/components/market-table"
import { SearchAndFilters } from "@/components/search-and-filters"
import { useWatchlist } from "@/hooks/use-watchlist"
import { useDebounce } from "@/hooks/use-debounce"
import type { Coin } from "@/types/coin"

export default function WatchlistPage() {
  const { watchlist } = useWatchlist()
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState<"market_cap" | "volume_24h" | "price_change_percentage_24h">("market_cap")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")
  const [priceChangeFilter, setPriceChangeFilter] = useState<"all" | "positive" | "negative">("all")

  const debouncedSearchTerm = useDebounce(searchTerm, 300)

  const filteredAndSortedCoins = useMemo(() => {
    let filtered = watchlist.filter(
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
  }, [watchlist, debouncedSearchTerm, sortBy, sortOrder, priceChangeFilter])

  if (watchlist.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Your Watchlist</h1>
          <p className="text-muted-foreground mt-2">Keep track of your favorite cryptocurrencies</p>
        </div>

        <Card>
          <CardContent className="p-12 text-center">
            <Star className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">Your watchlist is empty</h3>
            <p className="text-muted-foreground mb-6">
              Start adding cryptocurrencies to your watchlist to track their performance.
            </p>
            <Link href="/">
              <Button>
                <TrendingUp className="mr-2 h-4 w-4" />
                Browse Markets
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Your Watchlist</h1>
        <p className="text-muted-foreground mt-2">
          {watchlist.length} cryptocurrency{watchlist.length !== 1 ? "s" : ""} in your watchlist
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

      <MarketTable coins={filteredAndSortedCoins} loading={false} error={null} currentPage={1} />

      {filteredAndSortedCoins.length === 0 && watchlist.length > 0 && (
        <Card className="mt-6">
          <CardContent className="p-8 text-center">
            <p className="text-muted-foreground">No cryptocurrencies found matching your search criteria.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

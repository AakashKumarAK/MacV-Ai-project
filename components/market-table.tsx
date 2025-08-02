"use client"
import Link from "next/link"
import Image from "next/image"
import { Star, TrendingUp, TrendingDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { useToast } from "@/hooks/use-toast"
import { useWatchlist } from "@/hooks/use-watchlist"
import type { Coin } from "@/types/coin"
import { formatCurrency, formatPercentage } from "@/lib/utils"

interface MarketTableProps {
  coins: Coin[]
  loading: boolean
  error: string | null
  currentPage: number
}

export function MarketTable({ coins, loading, error, currentPage }: MarketTableProps) {
  const { toast } = useToast()
  const { watchlist, addToWatchlist, removeFromWatchlist } = useWatchlist()

  const handleWatchlistToggle = (coin: Coin) => {
    const isInWatchlist = watchlist.some((w) => w.id === coin.id)

    if (isInWatchlist) {
      removeFromWatchlist(coin.id)
      toast({
        title: "Removed from watchlist",
        description: `${coin.name} has been removed from your watchlist.`,
      })
    } else {
      addToWatchlist(coin)
      toast({
        title: "Added to watchlist",
        description: `${coin.name} has been added to your watchlist.`,
      })
    }
  }

  if (loading) {
    return <TableSkeleton />
  }

  if (error) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <p className="text-destructive">Error loading data: {error}</p>
        </CardContent>
      </Card>
    )
  }

  if (coins.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <p className="text-muted-foreground">No cryptocurrencies found matching your criteria.</p>
        </CardContent>
      </Card>
    )
  }

  const startIndex = (currentPage - 1) * 50

  return (
    <Card>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b bg-muted/50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium">#</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Coin</th>
                <th className="px-4 py-3 text-right text-sm font-medium">Price</th>
                <th className="px-4 py-3 text-right text-sm font-medium">24h %</th>
                <th className="px-4 py-3 text-right text-sm font-medium">Market Cap</th>
                <th className="px-4 py-3 text-right text-sm font-medium">Volume (24h)</th>
                <th className="px-4 py-3 text-center text-sm font-medium">Watch</th>
              </tr>
            </thead>
            <tbody>
              {coins.map((coin, index) => {
                const isInWatchlist = watchlist.some((w) => w.id === coin.id)
                const priceChange = coin.price_change_percentage_24h
                const isPositive = priceChange > 0

                return (
                  <tr key={coin.id} className="border-b hover:bg-muted/50 transition-colors">
                    <td className="px-4 py-4 text-sm text-muted-foreground">{startIndex + index + 1}</td>
                    <td className="px-4 py-4">
                      <Link href={`/coin/${coin.id}`} className="flex items-center space-x-3 hover:underline">
                        <Image
                          src={coin.image || "/placeholder.svg"}
                          alt={coin.name}
                          width={32}
                          height={32}
                          className="rounded-full"
                        />
                        <div>
                          <div className="font-medium">{coin.name}</div>
                          <div className="text-sm text-muted-foreground uppercase">{coin.symbol}</div>
                        </div>
                      </Link>
                    </td>
                    <td className="px-4 py-4 text-right font-medium">{formatCurrency(coin.current_price)}</td>
                    <td className="px-4 py-4 text-right">
                      <div
                        className={`flex items-center justify-end space-x-1 ${
                          isPositive ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                        <span className="font-medium">{formatPercentage(Math.abs(priceChange))}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-right">{formatCurrency(coin.market_cap)}</td>
                    <td className="px-4 py-4 text-right">{formatCurrency(coin.total_volume)}</td>
                    <td className="px-4 py-4 text-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleWatchlistToggle(coin)}
                        className="h-8 w-8 p-0"
                      >
                        <Star
                          className={`h-4 w-4 ${
                            isInWatchlist ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                          }`}
                        />
                      </Button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}

function TableSkeleton() {
  return (
    <Card>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b bg-muted/50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium">#</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Coin</th>
                <th className="px-4 py-3 text-right text-sm font-medium">Price</th>
                <th className="px-4 py-3 text-right text-sm font-medium">24h %</th>
                <th className="px-4 py-3 text-right text-sm font-medium">Market Cap</th>
                <th className="px-4 py-3 text-right text-sm font-medium">Volume (24h)</th>
                <th className="px-4 py-3 text-center text-sm font-medium">Watch</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 10 }).map((_, index) => (
                <tr key={index} className="border-b">
                  <td className="px-4 py-4">
                    <Skeleton className="h-4 w-8" />
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-3">
                      <Skeleton className="h-8 w-8 rounded-full" />
                      <div className="space-y-1">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-3 w-12" />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <Skeleton className="h-4 w-16 ml-auto" />
                  </td>
                  <td className="px-4 py-4 text-right">
                    <Skeleton className="h-4 w-12 ml-auto" />
                  </td>
                  <td className="px-4 py-4 text-right">
                    <Skeleton className="h-4 w-20 ml-auto" />
                  </td>
                  <td className="px-4 py-4 text-right">
                    <Skeleton className="h-4 w-16 ml-auto" />
                  </td>
                  <td className="px-4 py-4 text-center">
                    <Skeleton className="h-8 w-8 mx-auto" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}

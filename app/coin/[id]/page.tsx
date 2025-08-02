"use client"
import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Star, TrendingUp, TrendingDown, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import { PriceChart } from "@/components/price-chart"
import { useCoinDetails } from "@/hooks/use-coin-details"
import { useWatchlist } from "@/hooks/use-watchlist"
import { useToast } from "@/hooks/use-toast"
import { formatCurrency, formatNumber, formatPercentage } from "@/lib/utils"


export default function CoinDetailPage() {
  const params = useParams()
  const coinId = params.id as string
  const { toast } = useToast()
  const { watchlist, addToWatchlist, removeFromWatchlist } = useWatchlist()
  const { data: coin, loading, error } = useCoinDetails(coinId)

  const handleWatchlistToggle = () => {
    if (!coin) return

    const isInWatchlist = watchlist.some((w) => w.id === coin.id)

    if (isInWatchlist) {
      removeFromWatchlist(coin.id)
      toast({
        title: "Removed from watchlist",
        description: `${coin.name} has been removed from your watchlist.`,
      })
    } else {
      const watchlistCoin = {
        id: coin.id,
        name: coin.name,
        symbol: coin.symbol,
        image: coin.image.small,
        current_price: coin.market_data.current_price.usd,
        market_cap: coin.market_data.market_cap.usd,
        market_cap_rank: coin.market_cap_rank,
        price_change_percentage_24h: coin.market_data.price_change_percentage_24h,
        total_volume: coin.market_data.total_volume.usd,
      }
      addToWatchlist(watchlistCoin)
      toast({
        title: "Added to watchlist",
        description: `${coin.name} has been added to your watchlist.`,
      })
    }
  }

  if (loading) {
    return <CoinDetailSkeleton />
  }

  if (error || !coin) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-destructive">Error loading coin details: {error}</p>
            <Link href="/">
              <Button className="mt-4">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Markets
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  const isInWatchlist = watchlist.some((w) => w.id === coin.id)
  const priceChange = coin.market_data.price_change_percentage_24h
  const isPositive = priceChange > 0

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href="/">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Markets
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Image
                    src={coin.image.large || "/placeholder.svg"}
                    alt={coin.name}
                    width={64}
                    height={64}
                    className="rounded-full"
                  />
                  <div>
                    <div className="flex items-center space-x-2">
                      <CardTitle className="text-2xl">{coin.name}</CardTitle>
                      <Badge variant="secondary" className="uppercase">
                        {coin.symbol}
                      </Badge>
                      <Badge variant="outline">Rank #{coin.market_cap_rank}</Badge>
                    </div>
                    <div className="flex items-center space-x-4 mt-2">
                      <div className="text-3xl font-bold">{formatCurrency(coin.market_data.current_price.usd)}</div>
                      <div className={`flex items-center space-x-1 ${isPositive ? "text-green-600" : "text-red-600"}`}>
                        {isPositive ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
                        <span className="text-lg font-medium">{formatPercentage(Math.abs(priceChange))}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <Button
                  onClick={handleWatchlistToggle}
                  variant={isInWatchlist ? "default" : "outline"}
                  className="flex items-center space-x-2"
                >
                  <Star className={`h-4 w-4 ${isInWatchlist ? "fill-current" : ""}`} />
                  <span>{isInWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}</span>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <PriceChart coinId={coinId} />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Market Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Market Cap</span>
                <span className="font-medium">{formatCurrency(coin.market_data.market_cap.usd)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">24h Volume</span>
                <span className="font-medium">{formatCurrency(coin.market_data.total_volume.usd)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Circulating Supply</span>
                <span className="font-medium">
                  {formatNumber(coin.market_data.circulating_supply)} {coin.symbol.toUpperCase()}
                </span>
              </div>
              {coin.market_data.total_supply && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Supply</span>
                  <span className="font-medium">
                    {formatNumber(coin.market_data.total_supply)} {coin.symbol.toUpperCase()}
                  </span>
                </div>
              )}
              {coin.market_data.max_supply && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Max Supply</span>
                  <span className="font-medium">
                    {formatNumber(coin.market_data.max_supply)} {coin.symbol.toUpperCase()}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-muted-foreground">All-Time High</span>
                <span className="font-medium">{formatCurrency(coin.market_data.ath.usd)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">All-Time Low</span>
                <span className="font-medium">{formatCurrency(coin.market_data.atl.usd)}</span>
              </div>
            </CardContent>
          </Card>

          {coin.description.en && (
            <Card>
              <CardHeader>
                <CardTitle>About {coin.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className="text-sm text-muted-foreground leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: coin.description.en.split(".")[0] + ".",
                  }}
                />
              </CardContent>
            </Card>
          )}

          {coin.links.homepage[0] && (
            <Card>
              <CardHeader>
                <CardTitle>Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <a
                  href={coin.links.homepage[0]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-sm text-primary hover:underline"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Official Website</span>
                </a>
                {coin.links.blockchain_site[0] && (
                  <a
                    href={coin.links.blockchain_site[0]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-sm text-primary hover:underline"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Blockchain Explorer</span>
                  </a>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

function CoinDetailSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Skeleton className="h-10 w-32 mb-6" />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Skeleton className="h-16 w-16 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-8 w-48" />
                    <Skeleton className="h-6 w-32" />
                  </div>
                </div>
                <Skeleton className="h-10 w-40" />
              </div>
            </CardHeader>
            <CardContent>
              <Skeleton className="h-80 w-full" />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-32" />
            </CardHeader>
            <CardContent className="space-y-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex justify-between">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-20" />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

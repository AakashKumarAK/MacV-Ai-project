"use client"

import { useState, useEffect } from "react"

interface CoinDetails {
  id: string
  name: string
  symbol: string
  market_cap_rank: number
  image: {
    small: string
    large: string
  }
  market_data: {
    current_price: {
      usd: number
    }
    market_cap: {
      usd: number
    }
    total_volume: {
      usd: number
    }
    price_change_percentage_24h: number
    circulating_supply: number
    total_supply: number | null
    max_supply: number | null
    ath: {
      usd: number
    }
    atl: {
      usd: number
    }
  }
  description: {
    en: string
  }
  links: {
    homepage: string[]
    blockchain_site: string[]
  }
}

export function useCoinDetails(coinId: string) {
  const [data, setData] = useState<CoinDetails | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCoinDetails = async () => {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch(
          `https://api.coingecko.com/api/v3/coins/${coinId}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`,
          {
            headers: {
              "x-cg-demo-api-key": process.env.NEXT_PUBLIC_COINGECKO_API_KEY || "",
            },
          },
        )

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const coinDetails = await response.json()
        setData(coinDetails)
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred")
      } finally {
        setLoading(false)
      }
    }

    if (coinId) {
      fetchCoinDetails()
    }
  }, [coinId])

  return { data, loading, error }
}

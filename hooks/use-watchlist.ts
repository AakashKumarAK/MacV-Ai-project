"use client"

import { useState, useEffect } from "react"
import type { Coin } from "@/types/coin"

const WATCHLIST_KEY = "crypto-watchlist"

export function useWatchlist() {
  const [watchlist, setWatchlist] = useState<Coin[]>([])

  useEffect(() => {
    const stored = localStorage.getItem(WATCHLIST_KEY)
    if (stored) {
      try {
        setWatchlist(JSON.parse(stored))
      } catch (error) {
        console.error("Error parsing watchlist from localStorage:", error)
      }
    }
  }, [])

  const addToWatchlist = (coin: Coin) => {
    const newWatchlist = [...watchlist, coin]
    setWatchlist(newWatchlist)
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(newWatchlist))
  }

  const removeFromWatchlist = (coinId: string) => {
    const newWatchlist = watchlist.filter((coin) => coin.id !== coinId)
    setWatchlist(newWatchlist)
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(newWatchlist))
  }

  return {
    watchlist,
    addToWatchlist,
    removeFromWatchlist,
  }
}

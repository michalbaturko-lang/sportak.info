'use client'

import { useState, useEffect } from 'react'

interface LiveMatch {
  id: string
  homeTeam: string
  awayTeam: string
  homeScore: number
  awayScore: number
  minute: string
  status: 'live' | 'finished' | 'scheduled'
  competition: string
  competitionIcon: string
  startTime?: string
  date?: string
}

interface MatchesResponse {
  matches: LiveMatch[]
  lastUpdate: string
  liveCount: number
  olympicBreak?: boolean
  olympicBreakMessage?: string
}

export default function LiveMatches() {
  const [matches, setMatches] = useState<LiveMatch[]>([])
  const [loading, setLoading] = useState(true)
  const [lastUpdate, setLastUpdate] = useState<string>('')
  const [olympicMessage, setOlympicMessage] = useState<string>('')

  const fetchMatches = async () => {
    try {
      const response = await fetch('/api/matches')
      const data: MatchesResponse = await response.json()
      setMatches(data.matches || [])
      setLastUpdate(new Date().toLocaleTimeString('cs-CZ'))
      if (data.olympicBreakMessage) {
        setOlympicMessage(data.olympicBreakMessage)
      }
    } catch (error) {
      console.error('Error fetching matches:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMatches()
    const interval = setInterval(fetchMatches, 60000)
    return () => clearInterval(interval)
  }, [])

  const scheduledMatches = matches.filter(m => m.status === 'scheduled')
  const finishedMatches = matches.filter(m => m.status === 'finished')

  const plScheduled = scheduledMatches.filter(m => m.competition === 'Premier League')
  const plFinished = finishedMatches.filter(m => m.competition === 'Premier League')
  const elFinished = finishedMatches.filter(m => m.competition === 'Tipsport extraliga')

  if (loading) {
    return (
      <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50">
        <div className="animate-pulse">
          <div className="h-6 bg-slate-700 rounded w-1/3 mb-4"></div>
          <div className="space-y-3">
            <div className="h-16 bg-slate-700 rounded"></div>
            <div className="h-16 bg-slate-700 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span>⚽🏒</span>
          Zápasy
        </h3>
        <span className="text-xs text-gray-500">
          {lastUpdate}
        </span>
      </div>

      {/* Premier League - dnešní/nadcházející zápasy */}
      {plScheduled.length > 0 && (
        <div className="mb-4">
          <div className="text-xs text-purple-400 font-semibold mb-2 uppercase tracking-wide">
            ⚽ Premier League - Matchweek 25
          </div>
          <div className="space-y-2">
            {plScheduled.map((match) => (
              <div
                key={match.id}
                className="bg-slate-700/30 rounded-xl p-3 border border-slate-600/30"
              >
                <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                  <span>{match.competition}</span>
                  <span className="text-blue-400">{match.date} {match.startTime}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300 text-sm flex-1">{match.homeTeam}</span>
                  <div className="bg-slate-600/50 rounded-lg px-3 py-1 mx-2">
                    <span className="text-gray-400">vs</span>
                  </div>
                  <span className="text-gray-300 text-sm flex-1 text-right">{match.awayTeam}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Premier League - odehrané */}
      {plFinished.length > 0 && (
        <div className="mb-4">
          <div className="text-xs text-green-400 font-semibold mb-2 uppercase tracking-wide">
            ⚽ Odehrané - PL
          </div>
          <div className="space-y-2">
            {plFinished.map((match) => (
              <div
                key={match.id}
                className="bg-slate-700/20 rounded-xl p-3 border border-slate-600/20"
              >
                <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                  <span>{match.competition}</span>
                  <span className="text-green-400">{match.date} Konec</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm flex-1">{match.homeTeam}</span>
                  <div className="bg-slate-700/50 rounded-lg px-3 py-1 mx-2">
                    <span className="text-lg font-bold text-gray-300">
                      {match.homeScore} - {match.awayScore}
                    </span>
                  </div>
                  <span className="text-gray-400 text-sm flex-1 text-right">{match.awayTeam}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Extraliga - odehrané + olympijská pauza */}
      {elFinished.length > 0 && (
        <div className="mb-4">
          <div className="text-xs text-blue-400 font-semibold mb-2 uppercase tracking-wide">
            🏒 Poslední zápasy extraligy
          </div>
          <div className="space-y-2">
            {elFinished.slice(0, 5).map((match) => (
              <div
                key={match.id}
                className="bg-slate-700/20 rounded-xl p-3 border border-slate-600/20"
              >
                <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                  <span>{match.competition}</span>
                  <span className="text-blue-400">{match.date}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm flex-1">{match.homeTeam}</span>
                  <div className="bg-slate-700/50 rounded-lg px-3 py-1 mx-2">
                    <span className="text-lg font-bold text-gray-300">
                      {match.homeScore} - {match.awayScore}
                    </span>
                  </div>
                  <span className="text-gray-400 text-sm flex-1 text-right">{match.awayTeam}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Olympijská pauza info */}
      {olympicMessage && (
        <div className="bg-blue-900/30 rounded-xl p-3 border border-blue-500/30 mt-3">
          <div className="flex items-center gap-2 text-blue-300 text-sm">
            <span>🏔️</span>
            <span>{olympicMessage}</span>
          </div>
        </div>
      )}

      {matches.length === 0 && (
        <p className="text-gray-500 text-center py-4">
          Žádné zápasy k zobrazení
        </p>
      )}
    </div>
  )
}

'use client'

import { hockeyTeams, getHockeyTeamsByPoints } from '@/data/hockey'
import Link from 'next/link'

export default function HockeyTeamsPage() {
  const sortedTeams = getHockeyTeamsByPoints()

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-900/20 to-slate-900">
      {/* Header */}
      <header className="bg-slate-900/80 border-b border-blue-500/30 sticky top-0 z-50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <span className="text-2xl">⚽</span>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Sportak.info
              </span>
            </Link>
            <nav className="flex gap-6">
              <Link href="/" className="text-gray-300 hover:text-white transition-colors">Domů</Link>
              <Link href="/tymy" className="text-gray-300 hover:text-white transition-colors">Fotbal</Link>
              <Link href="/hokej" className="text-blue-400 font-semibold">Hokej</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Page Title */}
      <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 border-b border-blue-500/20">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            🏒 Tipsport extraliga
          </h1>
          <p className="text-gray-300">
            Všech 14 týmů české hokejové extraligy - klikni pro detail a hráče
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Teams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedTeams.map((team, index) => (
            <Link
              key={team.id}
              href={`/hokej/${team.id}`}
              className="group bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-700/50 hover:border-blue-500/50 transition-all hover:scale-105 hover:shadow-xl hover:shadow-blue-500/20"
            >
              {/* Arena preview */}
              <div className="h-32 overflow-hidden relative">
                <img
                  src={`/api/stadium-image?url=${encodeURIComponent(team.arenaImageUrl)}`}
                  alt={team.arenaName}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                <div className="absolute bottom-2 left-3 text-white text-sm font-semibold">
                  #{index + 1} v tabulce
                </div>
              </div>

              {/* Team info */}
              <div className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={team.logoUrl}
                    alt={team.name}
                    className="w-12 h-12 object-contain"
                  />
                  <div>
                    <h2 className="font-bold text-white text-lg group-hover:text-blue-400 transition-colors">
                      {team.shortName}
                    </h2>
                    <p className="text-gray-400 text-sm">🏟️ {team.arenaName}</p>
                  </div>
                </div>

                {/* Quick stats */}
                <div className="grid grid-cols-4 gap-2 text-center text-xs">
                  <div className="bg-slate-700/50 rounded py-2">
                    <div className="text-blue-400 font-bold">{team.points}</div>
                    <div className="text-gray-500">Body</div>
                  </div>
                  <div className="bg-slate-700/50 rounded py-2">
                    <div className="text-green-400 font-bold">{team.wins}</div>
                    <div className="text-gray-500">Výhry</div>
                  </div>
                  <div className="bg-slate-700/50 rounded py-2">
                    <div className="text-cyan-400 font-bold">{team.goalsFor}</div>
                    <div className="text-gray-500">Góly</div>
                  </div>
                  <div className="bg-slate-700/50 rounded py-2">
                    <div className="text-red-400 font-bold">{team.losses}</div>
                    <div className="text-gray-500">Prohry</div>
                  </div>
                </div>

                {/* Players count */}
                <div className="mt-3 text-center text-gray-400 text-sm">
                  👥 {team.players.length} hráčů v týmu
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900/80 border-t border-blue-500/30 mt-12 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">
            Vytvořil <span className="text-blue-400 font-semibold">Míša</span> (9 let) |
            <span className="ml-2">⚽ Sportak.info 2025</span>
          </p>
        </div>
      </footer>
    </div>
  )
}

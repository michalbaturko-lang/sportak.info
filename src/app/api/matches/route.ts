import { NextResponse } from 'next/server'

interface LiveMatch {
  id: string
  homeTeam: string
  awayTeam: string
  homeScore: number
  awayScore: number
  minute: string
  status: 'finished' | 'scheduled'
  competition: string
  competitionIcon: string
  startTime?: string
  date: string
}

// Aktuální zápasy Premier League - Matchweek 25 (6.-8. února 2026)
// + Tipsport extraliga - olympijská pauza (30.1.-24.2.2026)
const MATCHES: LiveMatch[] = [
  // === PREMIER LEAGUE - Matchweek 25 ===

  // Pátek 6. února 2026 - ODEHRANÉ
  { id: 'pl-mw25-1', homeTeam: 'Leeds United', awayTeam: 'Nottingham Forest', homeScore: 3, awayScore: 1, minute: '', status: 'finished', competition: 'Premier League', competitionIcon: '⚽', date: '6.2.' },

  // Sobota 7. února 2026
  { id: 'pl-mw25-2', homeTeam: 'Manchester United', awayTeam: 'Tottenham', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Premier League', competitionIcon: '⚽', startTime: '13:30', date: '7.2.' },
  { id: 'pl-mw25-3', homeTeam: 'Arsenal', awayTeam: 'Sunderland', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Premier League', competitionIcon: '⚽', startTime: '16:00', date: '7.2.' },
  { id: 'pl-mw25-4', homeTeam: 'Bournemouth', awayTeam: 'Aston Villa', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Premier League', competitionIcon: '⚽', startTime: '16:00', date: '7.2.' },
  { id: 'pl-mw25-5', homeTeam: 'Burnley', awayTeam: 'West Ham', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Premier League', competitionIcon: '⚽', startTime: '16:00', date: '7.2.' },
  { id: 'pl-mw25-6', homeTeam: 'Fulham', awayTeam: 'Everton', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Premier League', competitionIcon: '⚽', startTime: '16:00', date: '7.2.' },
  { id: 'pl-mw25-7', homeTeam: 'Wolves', awayTeam: 'Chelsea', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Premier League', competitionIcon: '⚽', startTime: '16:00', date: '7.2.' },
  { id: 'pl-mw25-8', homeTeam: 'Newcastle', awayTeam: 'Brentford', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Premier League', competitionIcon: '⚽', startTime: '18:30', date: '7.2.' },

  // Neděle 8. února 2026
  { id: 'pl-mw25-9', homeTeam: 'Brighton', awayTeam: 'Crystal Palace', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Premier League', competitionIcon: '⚽', startTime: '15:00', date: '8.2.' },
  { id: 'pl-mw25-10', homeTeam: 'Liverpool', awayTeam: 'Manchester City', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Premier League', competitionIcon: '⚽', startTime: '17:30', date: '8.2.' },

  // === TIPSPORT EXTRALIGA - poslední zápasy před olympijskou pauzou ===
  // Kolo 47 - 29. ledna 2026
  { id: 'el-r47-1', homeTeam: 'Sparta Praha', awayTeam: 'Mladá Boleslav', homeScore: 4, awayScore: 1, minute: '', status: 'finished', competition: 'Tipsport extraliga', competitionIcon: '🏒', date: '29.1.' },
  { id: 'el-r47-2', homeTeam: 'Energie K. Vary', awayTeam: 'Liberec', homeScore: 3, awayScore: 2, minute: '', status: 'finished', competition: 'Tipsport extraliga', competitionIcon: '🏒', date: '29.1.' },
  { id: 'el-r47-3', homeTeam: 'Kladno', awayTeam: 'Plzeň', homeScore: 4, awayScore: 1, minute: '', status: 'finished', competition: 'Tipsport extraliga', competitionIcon: '🏒', date: '29.1.' },
  { id: 'el-r47-4', homeTeam: 'Litvínov', awayTeam: 'Mountfield HK', homeScore: 3, awayScore: 6, minute: '', status: 'finished', competition: 'Tipsport extraliga', competitionIcon: '🏒', date: '29.1.' },
  { id: 'el-r47-5', homeTeam: 'Třinec', awayTeam: 'Pardubice', homeScore: 3, awayScore: 2, minute: '', status: 'finished', competition: 'Tipsport extraliga', competitionIcon: '🏒', date: '29.1.' },

  // Dohrávky před pauzou
  { id: 'el-d1', homeTeam: 'Brno', awayTeam: 'Č. Budějovice', homeScore: 4, awayScore: 3, minute: '', status: 'finished', competition: 'Tipsport extraliga', competitionIcon: '🏒', date: '30.1.' },
  { id: 'el-d2', homeTeam: 'Sparta Praha', awayTeam: 'Č. Budějovice', homeScore: 4, awayScore: 3, minute: '', status: 'finished', competition: 'Tipsport extraliga', competitionIcon: '🏒', date: '1.2.' },
  { id: 'el-d3', homeTeam: 'Plzeň', awayTeam: 'Sparta Praha', homeScore: 4, awayScore: 1, minute: '', status: 'finished', competition: 'Tipsport extraliga', competitionIcon: '🏒', date: '2.2.' },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const sport = searchParams.get('sport')

  try {
    let matches = [...MATCHES]

    if (sport === 'football') {
      matches = matches.filter(m => m.competition === 'Premier League')
    } else if (sport === 'hockey') {
      matches = matches.filter(m => m.competition === 'Tipsport extraliga')
    }

    return NextResponse.json({
      matches,
      lastUpdate: new Date().toISOString(),
      liveCount: 0,
      olympicBreak: true,
      olympicBreakMessage: 'Tipsport extraliga: Olympijská pauza (30.1. - 24.2.2026). Další zápasy od 25. února.'
    })
  } catch (error) {
    console.error('Error in matches API:', error)
    return NextResponse.json({ error: 'Failed to fetch matches' }, { status: 500 })
  }
}

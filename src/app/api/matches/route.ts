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

// Statická data posledních a nadcházejících zápasů
// Žádné náhodné generování - výsledky se nemění
const MATCHES: LiveMatch[] = [
  // === PREMIER LEAGUE - poslední odehrané zápasy ===
  { id: 'pl-1', homeTeam: 'Liverpool', awayTeam: 'Manchester City', homeScore: 2, awayScore: 0, minute: '', status: 'finished', competition: 'Premier League', competitionIcon: '⚽', date: '2.2.' },
  { id: 'pl-2', homeTeam: 'Arsenal', awayTeam: 'Aston Villa', homeScore: 1, awayScore: 0, minute: '', status: 'finished', competition: 'Premier League', competitionIcon: '⚽', date: '1.2.' },
  { id: 'pl-3', homeTeam: 'Chelsea', awayTeam: 'West Ham', homeScore: 3, awayScore: 1, minute: '', status: 'finished', competition: 'Premier League', competitionIcon: '⚽', date: '1.2.' },
  { id: 'pl-4', homeTeam: 'Newcastle', awayTeam: 'Tottenham', homeScore: 2, awayScore: 1, minute: '', status: 'finished', competition: 'Premier League', competitionIcon: '⚽', date: '1.2.' },

  // === PREMIER LEAGUE - nadcházející zápasy ===
  { id: 'pl-5', homeTeam: 'Brighton', awayTeam: 'Crystal Palace', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Premier League', competitionIcon: '⚽', startTime: '16:00', date: '8.2.' },
  { id: 'pl-6', homeTeam: 'Manchester City', awayTeam: 'Chelsea', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Premier League', competitionIcon: '⚽', startTime: '13:30', date: '8.2.' },
  { id: 'pl-7', homeTeam: 'Manchester United', awayTeam: 'Everton', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Premier League', competitionIcon: '⚽', startTime: '16:00', date: '9.2.' },
  { id: 'pl-8', homeTeam: 'Wolves', awayTeam: 'Fulham', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Premier League', competitionIcon: '⚽', startTime: '15:00', date: '9.2.' },

  // === TIPSPORT EXTRALIGA - poslední odehrané zápasy ===
  { id: 'el-1', homeTeam: 'Sparta Praha', awayTeam: 'Pardubice', homeScore: 4, awayScore: 3, minute: '', status: 'finished', competition: 'Tipsport extraliga', competitionIcon: '🏒', date: '5.2.' },
  { id: 'el-2', homeTeam: 'Třinec', awayTeam: 'Litvínov', homeScore: 2, awayScore: 1, minute: '', status: 'finished', competition: 'Tipsport extraliga', competitionIcon: '🏒', date: '5.2.' },
  { id: 'el-3', homeTeam: 'Plzeň', awayTeam: 'Brno', homeScore: 3, awayScore: 2, minute: '', status: 'finished', competition: 'Tipsport extraliga', competitionIcon: '🏒', date: '5.2.' },
  { id: 'el-4', homeTeam: 'Liberec', awayTeam: 'Vítkovice', homeScore: 5, awayScore: 2, minute: '', status: 'finished', competition: 'Tipsport extraliga', competitionIcon: '🏒', date: '5.2.' },
  { id: 'el-5', homeTeam: 'Č. Budějovice', awayTeam: 'Kladno', homeScore: 4, awayScore: 1, minute: '', status: 'finished', competition: 'Tipsport extraliga', competitionIcon: '🏒', date: '4.2.' },

  // === TIPSPORT EXTRALIGA - nadcházející zápasy ===
  { id: 'el-6', homeTeam: 'Pardubice', awayTeam: 'Sparta Praha', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Tipsport extraliga', competitionIcon: '🏒', startTime: '18:00', date: '8.2.' },
  { id: 'el-7', homeTeam: 'Litvínov', awayTeam: 'Plzeň', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Tipsport extraliga', competitionIcon: '🏒', startTime: '17:00', date: '8.2.' },
  { id: 'el-8', homeTeam: 'Brno', awayTeam: 'Třinec', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Tipsport extraliga', competitionIcon: '🏒', startTime: '18:30', date: '9.2.' },
  { id: 'el-9', homeTeam: 'Mladá Boleslav', awayTeam: 'Hradec Králové', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Tipsport extraliga', competitionIcon: '🏒', startTime: '17:00', date: '9.2.' },
  { id: 'el-10', homeTeam: 'Olomouc', awayTeam: 'Karlovy Vary', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Tipsport extraliga', competitionIcon: '🏒', startTime: '17:00', date: '9.2.' },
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
      liveCount: 0
    })
  } catch (error) {
    console.error('Error in matches API:', error)
    return NextResponse.json({ error: 'Failed to fetch matches' }, { status: 500 })
  }
}

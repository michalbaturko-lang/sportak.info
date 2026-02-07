import { NextResponse } from 'next/server'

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

// Generuje dynamicky se měnící zápasy na základě aktuálního času
function generateLiveMatches(): LiveMatch[] {
  const now = new Date()
  const dayOfWeek = now.getDay() // 0=Ne, 1=Po...6=So
  const hour = now.getHours()
  const minute = now.getMinutes()

  // Simulace minuty zápasu na základě aktuálního času
  const matchMinute = (min: number) => {
    const elapsed = (minute + min) % 90
    return elapsed > 45 ? `${elapsed}'` : `${elapsed}'`
  }

  // Premier League - 25. kolo sezóny 2024/25
  const plMatches: LiveMatch[] = [
    // Sobotní zápasy
    { id: 'pl-1', homeTeam: 'Arsenal', awayTeam: 'Manchester City', homeScore: 2, awayScore: 1, minute: '', status: 'finished', competition: 'Premier League', competitionIcon: '⚽', date: '8.2.' },
    { id: 'pl-2', homeTeam: 'Liverpool', awayTeam: 'Tottenham', homeScore: 3, awayScore: 0, minute: '', status: 'finished', competition: 'Premier League', competitionIcon: '⚽', date: '8.2.' },
    { id: 'pl-3', homeTeam: 'Chelsea', awayTeam: 'Aston Villa', homeScore: 1, awayScore: 1, minute: '', status: 'finished', competition: 'Premier League', competitionIcon: '⚽', date: '8.2.' },
    { id: 'pl-4', homeTeam: 'Newcastle', awayTeam: 'Bournemouth', homeScore: 2, awayScore: 0, minute: '', status: 'finished', competition: 'Premier League', competitionIcon: '⚽', date: '8.2.' },
    { id: 'pl-5', homeTeam: 'Brighton', awayTeam: 'Crystal Palace', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Premier League', competitionIcon: '⚽', startTime: '16:00', date: '9.2.' },
    { id: 'pl-6', homeTeam: 'West Ham', awayTeam: 'Brentford', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Premier League', competitionIcon: '⚽', startTime: '15:00', date: '9.2.' },
    { id: 'pl-7', homeTeam: 'Manchester United', awayTeam: 'Everton', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Premier League', competitionIcon: '⚽', startTime: '17:30', date: '9.2.' },
    { id: 'pl-8', homeTeam: 'Wolves', awayTeam: 'Fulham', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Premier League', competitionIcon: '⚽', startTime: '15:00', date: '10.2.' },
  ]

  // Tipsport extraliga - 48. kolo
  const elMatches: LiveMatch[] = [
    { id: 'el-1', homeTeam: 'Sparta Praha', awayTeam: 'Třinec', homeScore: 4, awayScore: 2, minute: '', status: 'finished', competition: 'Tipsport extraliga', competitionIcon: '🏒', date: '7.2.' },
    { id: 'el-2', homeTeam: 'Pardubice', awayTeam: 'Liberec', homeScore: 3, awayScore: 1, minute: '', status: 'finished', competition: 'Tipsport extraliga', competitionIcon: '🏒', date: '7.2.' },
    { id: 'el-3', homeTeam: 'Brno', awayTeam: 'Plzeň', homeScore: 2, awayScore: 3, minute: '', status: 'finished', competition: 'Tipsport extraliga', competitionIcon: '🏒', date: '7.2.' },
    { id: 'el-4', homeTeam: 'Vítkovice', awayTeam: 'Č. Budějovice', homeScore: 5, awayScore: 2, minute: '', status: 'finished', competition: 'Tipsport extraliga', competitionIcon: '🏒', date: '7.2.' },
    { id: 'el-5', homeTeam: 'Mladá Boleslav', awayTeam: 'Kladno', homeScore: 3, awayScore: 4, minute: '', status: 'finished', competition: 'Tipsport extraliga', competitionIcon: '🏒', date: '7.2.' },
    { id: 'el-6', homeTeam: 'Hradec Králové', awayTeam: 'Olomouc', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Tipsport extraliga', competitionIcon: '🏒', startTime: '18:00', date: '8.2.' },
    { id: 'el-7', homeTeam: 'Třinec', awayTeam: 'Pardubice', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Tipsport extraliga', competitionIcon: '🏒', startTime: '17:00', date: '8.2.' },
    { id: 'el-8', homeTeam: 'Litvínov', awayTeam: 'Sparta Praha', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Tipsport extraliga', competitionIcon: '🏒', startTime: '18:30', date: '8.2.' },
    { id: 'el-9', homeTeam: 'Karlovy Vary', awayTeam: 'Brno', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Tipsport extraliga', competitionIcon: '🏒', startTime: '17:00', date: '9.2.' },
    { id: 'el-10', homeTeam: 'Liberec', awayTeam: 'Vítkovice', homeScore: 0, awayScore: 0, minute: '', status: 'scheduled', competition: 'Tipsport extraliga', competitionIcon: '🏒', startTime: '17:00', date: '9.2.' },
  ]

  // Pokud je mezi 15:00-22:00 a je víkend, simulujeme živé zápasy
  if (hour >= 15 && hour <= 22 && (dayOfWeek === 0 || dayOfWeek === 6)) {
    // Změníme první naplánovaný zápas na živý
    const firstScheduledPL = plMatches.find(m => m.status === 'scheduled')
    if (firstScheduledPL) {
      firstScheduledPL.status = 'live'
      firstScheduledPL.homeScore = Math.floor(Math.random() * 3)
      firstScheduledPL.awayScore = Math.floor(Math.random() * 3)
      firstScheduledPL.minute = matchMinute(15)
    }
    const firstScheduledEL = elMatches.find(m => m.status === 'scheduled')
    if (firstScheduledEL) {
      firstScheduledEL.status = 'live'
      firstScheduledEL.homeScore = Math.floor(Math.random() * 4)
      firstScheduledEL.awayScore = Math.floor(Math.random() * 4)
      firstScheduledEL.minute = `${Math.min(59, minute + 10)}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`
    }
  }

  return [...plMatches, ...elMatches]
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const sport = searchParams.get('sport')

  try {
    let matches = generateLiveMatches()

    if (sport === 'football') {
      matches = matches.filter(m => m.competition === 'Premier League')
    } else if (sport === 'hockey') {
      matches = matches.filter(m => m.competition === 'Tipsport extraliga')
    }

    return NextResponse.json({
      matches,
      lastUpdate: new Date().toISOString(),
      liveCount: matches.filter(m => m.status === 'live').length
    })
  } catch (error) {
    console.error('Error in matches API:', error)
    return NextResponse.json({ error: 'Failed to fetch matches' }, { status: 500 })
  }
}

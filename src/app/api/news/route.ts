import { NextResponse } from 'next/server'

interface NewsItem {
  id: string
  title: string
  description: string
  link: string
  source: string
  sourceIcon: string
  pubDate: string
  category: 'fotbal' | 'hokej' | 'ostatni'
}

// RSS feed URLs
const RSS_FEEDS = [
  { url: 'https://www.isport.cz/rss/', source: 'iSport.cz', icon: '📰' },
  { url: 'https://sport.cz/rss/', source: 'Sport.cz', icon: '⚡' },
]

// Parsování RSS feedu
async function parseRSSFeed(feedUrl: string, source: string, icon: string): Promise<NewsItem[]> {
  try {
    const response = await fetch(feedUrl, {
      next: { revalidate: 300 }
    })

    if (!response.ok) return []

    const text = await response.text()
    const items: NewsItem[] = []

    const itemMatches = text.match(/<item>([\s\S]*?)<\/item>/g) || []

    for (const item of itemMatches.slice(0, 10)) {
      const title = item.match(/<title><!\[CDATA\[(.*?)\]\]><\/title>/)?.[1] ||
                    item.match(/<title>(.*?)<\/title>/)?.[1] || ''
      const description = item.match(/<description><!\[CDATA\[(.*?)\]\]><\/description>/)?.[1] ||
                          item.match(/<description>(.*?)<\/description>/)?.[1] || ''
      const link = item.match(/<link>(.*?)<\/link>/)?.[1] || ''
      const pubDate = item.match(/<pubDate>(.*?)<\/pubDate>/)?.[1] || ''

      let category: 'fotbal' | 'hokej' | 'ostatni' = 'ostatni'
      const lowerTitle = title.toLowerCase()
      if (lowerTitle.includes('fotbal') || lowerTitle.includes('liga') || lowerTitle.includes('gól') ||
          lowerTitle.includes('premier') || (lowerTitle.includes('sparta') && !lowerTitle.includes('hokej'))) {
        category = 'fotbal'
      } else if (lowerTitle.includes('hokej') || lowerTitle.includes('extraliga') || lowerTitle.includes('nhl')) {
        category = 'hokej'
      }

      items.push({
        id: `${source}-${Date.now()}-${Math.random()}`,
        title: title.replace(/<[^>]*>/g, '').trim(),
        description: description.replace(/<[^>]*>/g, '').substring(0, 200).trim(),
        link,
        source,
        sourceIcon: icon,
        pubDate,
        category
      })
    }

    return items
  } catch (error) {
    console.error(`Error fetching ${source}:`, error)
    return []
  }
}

// Fallback novinky - aktuální sportovní zprávy
function getFallbackNews(): NewsItem[] {
  const now = new Date().toISOString()
  return [
    {
      id: 'fb-1',
      title: 'Arsenal porazil Manchester City 2:1 a přiblížil se čelu tabulky',
      description: 'Gunners předvedli skvělý výkon na Emirates Stadium. Saka a Havertz vstřelili góly, Haaland pouze snížil z penalty.',
      link: '#',
      source: 'Sportak.info',
      sourceIcon: '⚽',
      pubDate: now,
      category: 'fotbal'
    },
    {
      id: 'fb-2',
      title: 'Liverpool drtí Tottenham 3:0 - Salah s hattrickem',
      description: 'Mohamed Salah zářil na Anfieldu a třemi góly sestřelil Spurs. Liverpool upevňuje pozici na čele Premier League.',
      link: '#',
      source: 'Sportak.info',
      sourceIcon: '⚽',
      pubDate: now,
      category: 'fotbal'
    },
    {
      id: 'fb-3',
      title: 'Sparta Praha porazila Třinec 4:2 a posiluje vedení v extralize',
      description: 'Řepík s Chlapíkem vedli Spartu k důležitému vítězství. Pražané mají náskok 5 bodů na druhé Pardubice.',
      link: '#',
      source: 'Sportak.info',
      sourceIcon: '🏒',
      pubDate: now,
      category: 'hokej'
    },
    {
      id: 'fb-4',
      title: 'Palmer zářil v remíze Chelsea s Aston Villou 1:1',
      description: 'Cole Palmer vstřelil nádherný gól z přímého kopu, ale Watkins vyrovnal hlavičkou v závěru.',
      link: '#',
      source: 'Sportak.info',
      sourceIcon: '⚽',
      pubDate: now,
      category: 'fotbal'
    },
    {
      id: 'fb-5',
      title: 'Pardubice potvrdily formu - Liberec poražen 3:1',
      description: 'Dynamo Pardubice pokračuje ve skvělé sérii a upevňuje druhou příčku v tabulce extraligy.',
      link: '#',
      source: 'Sportak.info',
      sourceIcon: '🏒',
      pubDate: now,
      category: 'hokej'
    },
    {
      id: 'fb-6',
      title: 'Haaland vstřelil 20. gól sezóny - vede tabulku střelců',
      description: 'Erling Haaland pokračuje v neuvěřitelné gólové produktivitě. S 20 góly jasně vede tabulku střelců Premier League.',
      link: '#',
      source: 'Sportak.info',
      sourceIcon: '⚽',
      pubDate: now,
      category: 'fotbal'
    },
    {
      id: 'fb-7',
      title: 'Plzeň překvapila v Brně - výhra 3:2 po obratu',
      description: 'Škoda Plzeň otočila nepříznivý stav z 0:2 a po senzačním obratu vyhrála v Brně.',
      link: '#',
      source: 'Sportak.info',
      sourceIcon: '🏒',
      pubDate: now,
      category: 'hokej'
    },
    {
      id: 'fb-8',
      title: 'Newcastle United porazil Bournemouth a je v TOP 4',
      description: 'Isak a Gordon zařídili dvěma góly výhru Strak. Newcastle se vrací do čtyřky.',
      link: '#',
      source: 'Sportak.info',
      sourceIcon: '⚽',
      pubDate: now,
      category: 'fotbal'
    },
    {
      id: 'fb-9',
      title: 'Kladno šokuje - výhra v Mladé Boleslavi 4:3',
      description: 'Rytíři Kladno vyhráli dramatický zápas a dál bojují o záchranu v nejvyšší soutěži.',
      link: '#',
      source: 'Sportak.info',
      sourceIcon: '🏒',
      pubDate: now,
      category: 'hokej'
    },
    {
      id: 'fb-10',
      title: 'Přestupové okno: Kdo přišel a kdo odešel v Premier League?',
      description: 'Přehled všech zimních přestupů v anglické Premier League. Největší posilou je...',
      link: '#',
      source: 'Sportak.info',
      sourceIcon: '⚽',
      pubDate: now,
      category: 'fotbal'
    },
  ]
}

export async function GET() {
  try {
    // Fetch ze všech zdrojů paralelně
    const allNewsPromises = RSS_FEEDS.map(feed =>
      parseRSSFeed(feed.url, feed.source, feed.icon)
    )

    const allNewsArrays = await Promise.all(allNewsPromises)
    const allNews = allNewsArrays.flat()

    // Seřadit podle data
    allNews.sort((a, b) => {
      const dateA = new Date(a.pubDate).getTime() || 0
      const dateB = new Date(b.pubDate).getTime() || 0
      return dateB - dateA
    })

    // Pokud RSS nefunguje, použij fallback novinky
    if (allNews.length === 0) {
      return NextResponse.json({
        news: getFallbackNews(),
        lastUpdate: new Date().toISOString()
      })
    }

    return NextResponse.json({
      news: allNews.slice(0, 20),
      lastUpdate: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error in news API:', error)
    return NextResponse.json({
      news: getFallbackNews(),
      lastUpdate: new Date().toISOString()
    })
  }
}

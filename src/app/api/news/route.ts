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
      next: { revalidate: 3600 } // Cache na 1 hodinu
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
      const lowerTitle = (title + ' ' + description).toLowerCase()
      if (lowerTitle.includes('hokej') || lowerTitle.includes('extralig') || lowerTitle.includes('nhl') ||
          lowerTitle.includes('brusle') || lowerTitle.includes('play-off') || lowerTitle.includes('play off')) {
        category = 'hokej'
      } else if (lowerTitle.includes('fotbal') || lowerTitle.includes('premier') || lowerTitle.includes('gól') ||
          lowerTitle.includes('liga') || lowerTitle.includes('bundeslig') || lowerTitle.includes('champions')) {
        category = 'fotbal'
      }

      items.push({
        id: `${source}-${items.length}`,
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
    // === HOKEJ ===
    {
      id: 'fb-1',
      title: 'Sparta Praha porazila Pardubice 4:3 a upevňuje vedení v extralize',
      description: 'Řepík s Chlapíkem vedli Spartu k důležitému vítězství nad přímým konkurentem. Pražané mají náskok 5 bodů na čele tabulky.',
      link: '#',
      source: 'Sportak.info',
      sourceIcon: '🏒',
      pubDate: now,
      category: 'hokej'
    },
    {
      id: 'fb-2',
      title: 'Třinec porazil Litvínov 2:1 - Oceláři jsou zpět ve formě',
      description: 'Oceláři Třinec pokračují v sérii výher. Gólman Mazanec chytil 35 střel a byl hvězdou zápasu.',
      link: '#',
      source: 'Sportak.info',
      sourceIcon: '🏒',
      pubDate: now,
      category: 'hokej'
    },
    // === FOTBAL ===
    {
      id: 'fb-3',
      title: 'Liverpool porazil Manchester City 2:0 a vede Premier League',
      description: 'Mohamed Salah a Diogo Jota sestřelili Citizens na Anfieldu. Liverpool má na čele tabulky už 7bodový náskok.',
      link: '#',
      source: 'Sportak.info',
      sourceIcon: '⚽',
      pubDate: now,
      category: 'fotbal'
    },
    // === HOKEJ ===
    {
      id: 'fb-4',
      title: 'Liberec drtí Vítkovice 5:2 - Bílí Tygři ukazují sílu',
      description: 'Liberec předvedl dominantní výkon a s přehledem zvítězil nad Vítkovicemi. Filippi zazářil dvěma góly.',
      link: '#',
      source: 'Sportak.info',
      sourceIcon: '🏒',
      pubDate: now,
      category: 'hokej'
    },
    {
      id: 'fb-5',
      title: 'Plzeň otočila zápas v Brně - výhra 3:2',
      description: 'Škoda Plzeň předvedla skvělý obrat ze stavu 0:2 a odvezla z Brna tři body. Gulaš rozhodl v prodloužení.',
      link: '#',
      source: 'Sportak.info',
      sourceIcon: '🏒',
      pubDate: now,
      category: 'hokej'
    },
    // === FOTBAL ===
    {
      id: 'fb-6',
      title: 'Arsenal porazil Aston Villu 1:0 díky gólu Saky',
      description: 'Bukayo Saka rozhodl zápas v 73. minutě parádní ranou z hranice vápna. Arsenal drží druhé místo.',
      link: '#',
      source: 'Sportak.info',
      sourceIcon: '⚽',
      pubDate: now,
      category: 'fotbal'
    },
    // === HOKEJ ===
    {
      id: 'fb-7',
      title: 'Č. Budějovice přejely Kladno 4:1 - Motor válí doma',
      description: 'Jihočeši nepustili Kladno do hry a po přesvědčivém výkonu berou tři body.',
      link: '#',
      source: 'Sportak.info',
      sourceIcon: '🏒',
      pubDate: now,
      category: 'hokej'
    },
    {
      id: 'fb-8',
      title: 'Pardubice před play-off posilují - přichází útočník z KHL',
      description: 'Dynamo Pardubice oznámilo příchod zkušeného útočníka z KHL. Posila by měla pomoci v boji o titul.',
      link: '#',
      source: 'Sportak.info',
      sourceIcon: '🏒',
      pubDate: now,
      category: 'hokej'
    },
    // === FOTBAL ===
    {
      id: 'fb-9',
      title: 'Chelsea porazila West Ham 3:1 - Palmer s dvěma góly',
      description: 'Cole Palmer zazářil dvěma góly a přihrávkou. Chelsea se po výhře drží v první šestce Premier League.',
      link: '#',
      source: 'Sportak.info',
      sourceIcon: '⚽',
      pubDate: now,
      category: 'fotbal'
    },
    {
      id: 'fb-10',
      title: 'Haaland vstřelil 20. gól sezóny - vede tabulku střelců PL',
      description: 'Erling Haaland pokračuje v neuvěřitelné produktivitě. S 20 góly jasně vede tabulku střelců Premier League.',
      link: '#',
      source: 'Sportak.info',
      sourceIcon: '⚽',
      pubDate: now,
      category: 'fotbal'
    },
    // === HOKEJ ===
    {
      id: 'fb-11',
      title: 'Tabulka extraligy: Sparta vede, boj o play-off houstne',
      description: 'Do konce základní části zbývá 4 kol. O poslední místo v play-off bojují Kladno, Karlovy Vary a Mladá Boleslav.',
      link: '#',
      source: 'Sportak.info',
      sourceIcon: '🏒',
      pubDate: now,
      category: 'hokej'
    },
    {
      id: 'fb-12',
      title: 'Newcastle porazil Tottenham 2:1 díky gólu Isaka',
      description: 'Alexander Isak rozhodl derby v 85. minutě. Newcastle pokračuje ve skvělé domácí formě.',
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
    const allNewsPromises = RSS_FEEDS.map(feed =>
      parseRSSFeed(feed.url, feed.source, feed.icon)
    )

    const allNewsArrays = await Promise.all(allNewsPromises)
    const allNews = allNewsArrays.flat()

    allNews.sort((a, b) => {
      const dateA = new Date(a.pubDate).getTime() || 0
      const dateB = new Date(b.pubDate).getTime() || 0
      return dateB - dateA
    })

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

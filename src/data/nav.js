export const navGroups = [
  {
    label: 'PENGANTAR',
    items: [
      { path: '/', label: 'Beranda', icon: 'Home' },
      { path: '/overview', label: 'Sekilas Game', icon: 'Sparkles' },
    ],
  },
  {
    label: 'DASAR GAME',
    items: [
      { path: '/gameplay', label: 'Cara Bermain', icon: 'Gamepad2' },
      { path: '/cards', label: 'Kartu & Theme', icon: 'Layers' },
      { path: '/artists', label: 'Daftar Artis', icon: 'Users' },
      { path: '/songs', label: 'Daftar Lagu', icon: 'Music2' },
    ],
  },
  {
    label: 'PROGRESSION',
    items: [
      { path: '/leagues', label: 'Liga & Rank', icon: 'Trophy' },
      { path: '/missions', label: 'Misi & Event', icon: 'ListChecks' },
      { path: '/economy', label: 'Mata Uang', icon: 'Coins' },
    ],
  },
  {
    label: 'LAINNYA',
    items: [
      { path: '/tips', label: 'Tips & FAQ', icon: 'Lightbulb' },
      { path: '/glossary', label: 'Glosarium', icon: 'BookOpen' },
      { path: '/sources', label: 'Sumber Data', icon: 'ExternalLink' },
    ],
  },
]

export const pageTitles = {
  '/': 'Beranda',
  '/overview': 'Sekilas Game',
  '/gameplay': 'Cara Bermain',
  '/cards': 'Kartu & Theme',
  '/artists': 'Daftar Artis',
  '/songs': 'Daftar Lagu',
  '/leagues': 'Liga & Rank',
  '/missions': 'Misi & Event',
  '/economy': 'Mata Uang',
  '/tips': 'Tips & FAQ',
  '/glossary': 'Glosarium',
  '/sources': 'Sumber Data',
}

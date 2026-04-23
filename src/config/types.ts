// ─── Link button data shape ────────────────────────────────────────────────
export interface LinkItem {
  id:        string
  href:      string
  title:     string
  desc:      string
  ariaLabel: string
  accent:    'wa' | 'ig' | 'yt' | 'loc'
  icon:      React.ReactNode
}

// ─── Store metadata ────────────────────────────────────────────────────────
export interface StoreConfig {
  name:    string
  tagline: string
  city:    string
  year:    number
  address: string
  mapsUrl: string
}

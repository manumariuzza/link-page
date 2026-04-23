import type { LinkItem } from './types'
import { STORE, WHATSAPP_NUMBER, INSTAGRAM_URL, YOUTUBE_URL } from './store'
import {
  WhatsAppIcon,
  InstagramIcon,
  YouTubeIcon,
  LocationIcon,
} from '@/components/Icons'

// ─── senior-backend: Links array — derived from config, never hardcoded.
// Add, remove or reorder links only here.
// ─────────────────────────────────────────────────────────────────────────────

export const LINKS: LinkItem[] = [
  {
    id:        'whatsapp',
    href:      `https://wa.me/${WHATSAPP_NUMBER}`,
    title:     'WhatsApp',
    desc:      'Escribinos, te respondemos al toque',
    ariaLabel: 'Contactar por WhatsApp',
    accent:    'wa',
    icon:      <WhatsAppIcon />,
  },
  {
    id:        'instagram',
    href:      INSTAGRAM_URL,
    title:     'Instagram',
    desc:      'Seguinos y mirá las últimas novedades',
    ariaLabel: 'Ver Instagram de Pinamar Bike Store',
    accent:    'ig',
    icon:      <InstagramIcon />,
  },
  {
    id:        'youtube',
    href:      YOUTUBE_URL,
    title:     'YouTube',
    desc:      'Mirá reviews, tutoriales y más',
    ariaLabel: 'Ver canal de YouTube de Pinamar Bike Store',
    accent:    'yt',
    icon:      <YouTubeIcon />,
  },
  {
    id:        'location',
    href:      STORE.mapsUrl,
    title:     'Cómo Llegar',
    desc:      STORE.address,
    ariaLabel: 'Ver ubicación de la tienda en Google Maps',
    accent:    'loc',
    icon:      <LocationIcon />,
  },
]

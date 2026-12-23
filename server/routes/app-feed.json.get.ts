import { queryCollection } from '@nuxt/content/server'
import {
  inferServiceCategory,
  inferStudioArticleTag,
  minimarkToHtml,
  resolveAbsoluteUrl
} from '../utils/studioFeed'

const STUDIO_ORIGIN = 'https://photography.aghiljose.com'

interface GearCategory {
  category: string
  items: string[]
}

const DEFAULT_GEAR: GearCategory[] = [
  {
    category: 'Camera & Optics',
    items: [
      'Panasonic Lumix S5II (V-Log, 10-bit color, high dynamic range)',
      'Lumix S 20-60mm f/3.5-5.6 (Versatile wide-to-standard zoom)',
      'LUMIX S 50mm F1.8 (Fast prime for portraits & low-light cinematography)',
      'Sigma 60-600mm f/4.5-6.3 DG DN OS (Ultra-telephoto action & wildlife)'
    ]
  },
  {
    category: 'Stabilization & Movement',
    items: [
      'DJI RS 4 Mini Gimbal (Smooth handheld motion tracking)',
      'Professional Fluid Head Tripods (Stable framing and precise pans)'
    ]
  },
  {
    category: 'Aerial & Lighting',
    items: [
      'DJI Air 3S Drone (EU A1/A3 certified aerial videography & orbit tracking)',
      'Continuous & Studio Lighting (Key, fill, and ambient setup)'
    ]
  },
  {
    category: 'Post-Production',
    items: [
      'DaVinci Resolve Studio (V-Log color grading & vertical reframing)'
    ]
  }
]

function extractGear(indexDoc: unknown): GearCategory[] {
  const meta = (indexDoc as { meta?: { gear?: { categories?: unknown[] } } } | null)?.meta
  const categories = meta?.gear?.categories
  if (!Array.isArray(categories) || categories.length === 0) {
    return DEFAULT_GEAR
  }
  const parsed = categories
    .map((entry) => {
      if (!entry || typeof entry !== 'object') return null
      const obj = entry as { category?: unknown, items?: unknown }
      if (typeof obj.category !== 'string' || !Array.isArray(obj.items)) return null
      const items = obj.items.filter((item): item is string => typeof item === 'string')
      return items.length > 0 ? { category: obj.category, items } : null
    })
    .filter((item): item is GearCategory => item !== null)
  return parsed.length > 0 ? parsed : DEFAULT_GEAR
}

function extractFaq(indexDoc: unknown) {
  const faq = (indexDoc as {
    faq?: {
      categories?: Array<{
        title?: string
        questions?: Array<{ label?: string, content?: string }>
      }>
    }
  } | null)?.faq
  const categories = faq?.categories
  if (!Array.isArray(categories)) return []
  return categories.map(cat => ({
    title: cat.title || '',
    questions: Array.isArray(cat.questions)
      ? cat.questions.map(q => ({
          label: q.label || '',
          content: (q.content || '').trim()
        }))
      : []
  }))
}

export default defineEventHandler(async (event) => {
  const [rawPosts, rawProducts, indexDoc] = await Promise.all([
    queryCollection(event, 'blog').order('date', 'DESC').all(),
    queryCollection(event, 'products').all(),
    queryCollection(event, 'index').first()
  ])

  const services = rawProducts.map((product) => {
    const tags = Array.isArray(product.tags) ? product.tags : []
    const priceTag = tags.find(tag => tag.includes('€') || /from\s+\d+/i.test(tag)) || ''
    const displayTags = tags.filter(tag => tag !== priceTag)
    const slug = (product.title || '')
      .toLowerCase()
      .replaceAll(/[^a-z0-9]+/g, '-')
      .replaceAll(/^-+|-+$/g, '')

    return {
      id: slug,
      title: product.title,
      description: product.description,
      image: resolveAbsoluteUrl(product.image, STUDIO_ORIGIN),
      category: inferServiceCategory(product.title, displayTags),
      priceLabel: priceTag,
      tags: displayTags,
      date: product.date ? String(product.date).slice(0, 4) : '2026'
    }
  })

  const posts = rawPosts.map((post) => {
    const path = post.path || '/'
    const slug = path.replace(/^\/blog\/?/, '').replace(/\/+$/, '')
    const dateValue = post.date ? new Date(post.date).toISOString().slice(0, 10) : ''

    return {
      id: slug || path,
      slug,
      title: post.title || '',
      description: post.description || '',
      date: dateValue,
      minRead: typeof post.minRead === 'number' && post.minRead > 0 ? post.minRead : 5,
      image: resolveAbsoluteUrl(post.image, STUDIO_ORIGIN),
      url: resolveAbsoluteUrl(path, STUDIO_ORIGIN),
      tag: inferStudioArticleTag(post.title || ''),
      html: minimarkToHtml(post.body, STUDIO_ORIGIN)
    }
  })

  const galleryImages = services
    .filter(service => service.image.endsWith('.jpg'))
    .map(service => ({
      title: service.title,
      image: service.image
    }))

  setHeader(event, 'Content-Type', 'application/json; charset=utf-8')

  return {
    version: 1,
    generatedAt: new Date().toISOString(),
    studio: {
      name: 'Aghil Jose Studio',
      tagline: 'Photography, Videography & Drone · Augsburg & Munich',
      location: 'Augsburg & Munich, Germany',
      droneBadge: 'EU A1/A3 Certified Drone',
      email: 'business@aghiljose.com',
      bookingUrl: 'https://cal.com/aghiljosebusiness/15min',
      bookingOptions: [
        {
          minutes: 15,
          label: '15 min',
          subtitle: 'Quick intro & availability',
          url: 'https://cal.com/aghiljosebusiness/15min'
        },
        {
          minutes: 30,
          label: '30 min',
          subtitle: 'Project scope & creative brief',
          url: 'https://cal.com/aghiljosebusiness/30min'
        },
        {
          minutes: 60,
          label: '60 min',
          subtitle: 'In-depth production planning',
          url: 'https://cal.com/aghiljosebusiness/60min'
        }
      ],
      websiteUrl: STUDIO_ORIGIN,
      privacyPolicyUrl: `${STUDIO_ORIGIN}/studio-privacy-policy/`,
      instagramUrl: 'https://instagram.com/aghiljose',
      youtubeUrl: 'https://www.youtube.com/@aghiljv',
      linkedinUrl: 'https://www.linkedin.com/in/aghil-jose/'
    },
    heroImage: resolveAbsoluteUrl('/assets/images/products/weddingPhotography.jpg', STUDIO_ORIGIN),
    galleryImages,
    services,
    gear: extractGear(indexDoc),
    faq: extractFaq(indexDoc),
    posts
  }
})

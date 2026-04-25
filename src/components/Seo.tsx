import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'

const SITE_URL = 'https://handyman-prime.ca'
const OG_IMAGE_URL = `${SITE_URL}/og-image.png`

const upsertMeta = (key: 'name' | 'property', value: string, content: string) => {
	let meta = document.head.querySelector(`meta[${key}="${value}"]`) as HTMLMetaElement | null
	if (!meta) {
		meta = document.createElement('meta')
		meta.setAttribute(key, value)
		document.head.appendChild(meta)
	}
	meta.setAttribute('content', content)
}

const upsertLink = (rel: string, href: string, hreflang?: string) => {
	const selector = hreflang
		? `link[rel="${rel}"][hreflang="${hreflang}"]`
		: `link[rel="${rel}"]:not([hreflang])`

	let link = document.head.querySelector(selector) as HTMLLinkElement | null
	if (!link) {
		link = document.createElement('link')
		link.setAttribute('rel', rel)
		if (hreflang) {
			link.setAttribute('hreflang', hreflang)
		}
		document.head.appendChild(link)
	}
	link.setAttribute('href', href)
}

const upsertSchema = (id: string, data: Record<string, unknown>) => {
	let script = document.getElementById(id) as HTMLScriptElement | null
	if (!script) {
		script = document.createElement('script')
		script.type = 'application/ld+json'
		script.id = id
		document.head.appendChild(script)
	}
	script.textContent = JSON.stringify(data)
}

const Seo = () => {
	const { t, i18n } = useTranslation()
	const location = useLocation()

	useEffect(() => {
		const language = i18n.language === 'fr' ? 'fr' : 'en'
		const isFrench = language === 'fr'
		const locale = language === 'fr' ? 'fr_CA' : 'en_CA'
		const alternateLocale = language === 'fr' ? 'en_CA' : 'fr_CA'
		const path = location.pathname

		const pageMeta: Record<string, { title: string; description: string; keywords: string; robots?: string }> = {
			'/': {
				title: t('seo.title'),
				description: t('seo.description'),
				keywords: t('seo.keywords'),
				robots: 'index, follow'
			},
			'/imprint': {
				title: `${t('imprint.title')} | Handyman Prime Calgary`,
				description: isFrench
					? 'Informations legales et details de l entreprise Handyman Prime Calgary.'
					: 'Company details and legal information for Handyman Prime Calgary.',
				keywords: isFrench
					? 'mentions legales, informations legales, handyman calgary'
					: 'imprint, legal information, handyman calgary',
				robots: 'noindex, follow'
			},
			'/agb': {
				title: `${t('agb.title')} | Handyman Prime Calgary`,
				description: isFrench
					? 'Conditions generales pour les services de montage de meubles et de handyman a Calgary.'
					: 'Terms and conditions for furniture assembly and handyman services in Calgary.',
				keywords: isFrench
					? 'conditions generales, montage meubles calgary, handyman'
					: 'terms and conditions, furniture assembly calgary, handyman',
				robots: 'noindex, follow'
			},
			'/data-protection': {
				title: `${t('dataProtection.title')} | Handyman Prime Calgary`,
				description: isFrench
					? 'Politique de confidentialite et informations sur le traitement des donnees pour Handyman Prime Calgary.'
					: 'Privacy policy and data processing information for Handyman Prime Calgary.',
				keywords: isFrench
					? 'politique de confidentialite, protection des donnees, handyman calgary'
					: 'privacy policy, data protection, handyman calgary',
				robots: 'noindex, follow'
			}
		}

		const current = pageMeta[path] ?? pageMeta['/']
		const canonical = `${SITE_URL}${path}?lang=${language}`
		const alternateEn = `${SITE_URL}${path}?lang=en`
		const alternateFr = `${SITE_URL}${path}?lang=fr`
		const xDefault = `${SITE_URL}${path}`

		document.title = current.title
		document.documentElement.setAttribute('lang', language)

		upsertMeta('name', 'description', current.description)
		upsertMeta('name', 'keywords', current.keywords)
		upsertMeta('name', 'robots', current.robots ?? 'index, follow')
		upsertMeta('name', 'language', language === 'fr' ? 'French' : 'English')
		upsertMeta('name', 'geo.region', 'CA-AB')
		upsertMeta('name', 'geo.placename', 'Calgary')

		upsertMeta('property', 'og:type', 'website')
		upsertMeta('property', 'og:url', canonical)
		upsertMeta('property', 'og:title', current.title)
		upsertMeta('property', 'og:description', current.description)
		upsertMeta('property', 'og:image', OG_IMAGE_URL)
		upsertMeta('property', 'og:locale', locale)
		upsertMeta('property', 'og:locale:alternate', alternateLocale)
		upsertMeta('property', 'og:site_name', 'Handyman Prime Calgary')

		upsertMeta('name', 'twitter:card', 'summary_large_image')
		upsertMeta('name', 'twitter:url', canonical)
		upsertMeta('name', 'twitter:title', current.title)
		upsertMeta('name', 'twitter:description', current.description)
		upsertMeta('name', 'twitter:image', OG_IMAGE_URL)

		upsertLink('canonical', canonical)
		upsertLink('alternate', alternateEn, 'en')
		upsertLink('alternate', alternateFr, 'fr')
		upsertLink('alternate', xDefault, 'x-default')

		if (path === '/') {
			const localBusiness = {
				'@context': 'https://schema.org',
				'@type': 'LocalBusiness',
				'@id': `${SITE_URL}/#localbusiness`,
				name: 'Handyman Prime Calgary',
				description: current.description,
				url: xDefault,
				image: OG_IMAGE_URL,
				priceRange: '$$',
				areaServed: {
					'@type': 'City',
					name: 'Calgary'
				},
				address: {
					'@type': 'PostalAddress',
					addressLocality: 'Calgary',
					addressRegion: 'AB',
					addressCountry: 'CA'
				},
				openingHoursSpecification: {
					'@type': 'OpeningHoursSpecification',
					dayOfWeek: [
						'Monday',
						'Tuesday',
						'Wednesday',
						'Thursday',
						'Friday',
						'Saturday',
						'Sunday'
					],
					opens: '08:00',
					closes: '20:00'
				}
			}

			const service = {
				'@context': 'https://schema.org',
				'@type': 'Service',
				serviceType: 'Furniture Assembly and Handyman Services',
				provider: {
					'@type': 'LocalBusiness',
					name: 'Handyman Prime Calgary',
					url: xDefault
				},
				areaServed: {
					'@type': 'City',
					name: 'Calgary'
				},
				description: current.description
			}

			upsertSchema('seo-schema-local-business', localBusiness)
			upsertSchema('seo-schema-service', service)
		}
	}, [i18n.language, location.pathname, t])

	useEffect(() => {
		const currentLang = i18n.language === 'fr' ? 'fr' : 'en'
		const url = new URL(window.location.href)
		const currentParam = url.searchParams.get('lang')

		if (currentParam !== currentLang) {
			url.searchParams.set('lang', currentLang)
			window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`)
		}
	}, [i18n.language])

	return null
}

export default Seo
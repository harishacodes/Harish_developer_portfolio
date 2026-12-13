import { useEffect } from 'react'

function upsertMeta(attrName, attrValue, content) {
  if (!content) return
  let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attrName, attrValue)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function upsertLink(rel, href) {
  if (!href) return
  let link = document.head.querySelector(`link[rel="${rel}"]`)
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', rel)
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

/**
 * Reusable zero-dependency SEO head manager compatible with static prerendering.
 * Updates existing <head> tags in place during client navigation to prevent duplicates.
 */
export default function SEO({
  title,
  description,
  canonicalUrl,
  ogImage,
  type = 'website',
  noindex = false,
  schema,
}) {
  useEffect(() => {
    if (title) {
      document.title = title
      upsertMeta('property', 'og:title', title)
      upsertMeta('name', 'twitter:title', title)
    }

    if (description) {
      upsertMeta('name', 'description', description)
      upsertMeta('property', 'og:description', description)
      upsertMeta('name', 'twitter:description', description)
    }

    if (canonicalUrl) {
      upsertLink('canonical', canonicalUrl)
      upsertMeta('property', 'og:url', canonicalUrl)
    }

    if (ogImage) {
      upsertMeta('property', 'og:image', ogImage)
      upsertMeta('name', 'twitter:image', ogImage)
    }

    upsertMeta('property', 'og:type', type)
    upsertMeta(
      'name',
      'robots',
      noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    )

    if (schema) {
      let script = document.getElementById('seo-jsonld')
      if (!script) {
        script = document.createElement('script')
        script.id = 'seo-jsonld'
        script.type = 'application/ld+json'
        document.head.appendChild(script)
      }
      script.textContent = JSON.stringify(schema)
    }
  }, [title, description, canonicalUrl, ogImage, type, noindex, schema])

  return null
}

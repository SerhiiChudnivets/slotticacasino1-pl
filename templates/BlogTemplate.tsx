import React from 'react'

interface MediaFile {
  id?: number
  name?: string
  url?: string
  alt?: string
  alternativeText?: string
}

interface ContentSection {
  id?: number
  heading?: string
  text?: string
  image?: MediaFile
  cta_text?: string
  cta_link?: string
  layout?: string
}

interface PageData {
  title: string
  slug: string
  content?: string
  seo_title?: string
  seo_description?: string
  html_head?: string
  hero_title?: string
  hero_subtitle?: string
  hero_badge?: string
  hero_image?: MediaFile
  cta_text?: string
  cta_link?: string
  sections?: ContentSection[]
  template?: string
  faq_title?: string
  FAQ?: { id?: number; question: string; answer: string }[]
}

interface SiteData {
  name: string
  url: string
  site_name?: string
  accent_color?: string
  footer_text?: string
  allow_indexing?: boolean
  logo?: MediaFile
  login_text?: string
  register_text?: string
  redirect_link?: string
  pages?: PageData[]
  header_menu?: any[]
  footer_menu?: any[]
}

const getMediaAlt = (media?: MediaFile | null, fallback = '') => {
  if (!media) return fallback
  return media.alt || media.alternativeText || media.name || fallback
}

const styles = `
  .f30k3sxw4zk3 {
    font-family: 'Georgia', 'Times New Roman', serif;
    background: #fafafa;
    color: #333;
    min-height: 100vh;
  }

  .r12uubo1cn7n {
    background: #fff;
    border-bottom: 1px solid #eee;
    padding: 1rem 0;
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .p0jeghub3z4l {
    max-width: 700px;
    margin: 0 auto;
    padding: 0 1.5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .a0zkuholl29h {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 1.25rem;
    font-weight: 700;
    color: #1a1a1a;
    text-decoration: none;
  }

  .unm16qrji4zx {
    display: flex;
    gap: 1.5rem;
  }

  .unm16qrji4zx a {
    color: #666;
    text-decoration: none;
    font-size: 0.9rem;
    transition: color 0.3s;
  }

  .unm16qrji4zx a:hover {
    color: #1a1a1a;
  }

  .h0wzelx8g7hy {
    max-width: 700px;
    margin: 0 auto;
    padding: 3rem 1.5rem;
  }

  .bsjet6dktmg0 {
    margin-bottom: 3rem;
    padding-bottom: 2rem;
    border-bottom: 1px solid #eee;
  }

  .d2o81os5a4xt {
    display: inline-block;
    background: #f0f0f0;
    color: #666;
    padding: 0.25rem 0.75rem;
    border-radius: 4px;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 1rem;
  }

  .h0wzelx8g7hy h1 {
    font-size: 2.5rem;
    line-height: 1.2;
    color: #1a1a1a;
    margin-bottom: 1rem;
    font-weight: 400;
  }

  .l7cmx4uakyo9 {
    font-size: 1.25rem;
    color: #666;
    line-height: 1.6;
    font-style: italic;
  }

  .qy23bj4wen4j {
    width: 100%;
    margin: 2rem 0;
    border-radius: 8px;
  }

  .u2y29hqastdk {
    font-size: 1.125rem;
    line-height: 1.9;
    color: #444;
  }

  .u2y29hqastdk h2 {
    font-size: 1.75rem;
    color: #1a1a1a;
    margin: 3rem 0 1.5rem;
    font-weight: 400;
  }

  .u2y29hqastdk h3 {
    font-size: 1.375rem;
    color: #1a1a1a;
    margin: 2.5rem 0 1rem;
    font-weight: 600;
  }

  .u2y29hqastdk p {
    margin-bottom: 1.75rem;
  }

  .u2y29hqastdk a {
    color: #0066cc;
    text-decoration: underline;
  }

  .u2y29hqastdk blockquote {
    border-left: 3px solid #ddd;
    padding-left: 1.5rem;
    margin: 2rem 0;
    font-style: italic;
    color: #666;
  }

  .u2y29hqastdk ul, .u2y29hqastdk ol {
    margin: 1.5rem 0;
    padding-left: 1.5rem;
  }

  .u2y29hqastdk li {
    margin-bottom: 0.75rem;
  }

  .u2y29hqastdk img {
    max-width: 100%;
    border-radius: 8px;
    margin: 2rem 0;
  }

  .shi3h3zikuco {
    margin: 3rem 0;
    padding: 2rem;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  }

  .shi3h3zikuco h2 {
    font-size: 1.5rem;
    color: #1a1a1a;
    margin-bottom: 1rem;
    font-weight: 600;
    font-family: 'Space Grotesk', sans-serif;
  }

  .k13f4l9v76ms {
    color: #555;
    line-height: 1.8;
  }

  .shi3h3zikuco img {
    width: 100%;
    border-radius: 8px;
    margin-top: 1.5rem;
  }

  .leajq29vc8be {
    display: inline-block;
    background: #1a1a1a;
    color: #fff;
    padding: 0.75rem 1.5rem;
    border-radius: 6px;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 0.9rem;
    text-decoration: none;
    margin-top: 1rem;
    transition: background 0.3s;
  }

  .leajq29vc8be:hover {
    background: #333;
  }

  .ytfch0wzt14f {
    background: #fff;
    border-top: 1px solid #eee;
    padding: 2rem;
    text-align: center;
    color: #999;
    font-size: 0.875rem;
    font-family: 'Space Grotesk', sans-serif;
  }

  .mrjvehsid9jm {
    margin: 3rem 0;
  }

  .mrjvehsid9jm h2 {
    font-size: 1.75rem;
    color: #1a1a1a;
    margin-bottom: 1.5rem;
    font-family: 'Space Grotesk', sans-serif;
  }

  .nxyaqfxw54te {
    padding: 1.5rem 0;
    border-bottom: 1px solid #eee;
  }

  .syc2euwb5z94 {
    font-size: 1.125rem;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 0.5rem;
    font-family: 'Space Grotesk', sans-serif;
  }

  .l0vlemdw5kxc {
    color: #555;
    line-height: 1.7;
  }

  @media (max-width: 768px) {
    .h0wzelx8g7hy h1 { font-size: 1.75rem; }
    .u2y29hqastdk { font-size: 1rem; }
    .unm16qrji4zx { display: none; }
  }
`

export default function BlogTemplate({ page, site }: { page: PageData; site: SiteData }) {
  const siteName = site.site_name || site.name

  return (
    <div className="f30k3sxw4zk3">
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <header className="r12uubo1cn7n">
        <div className="p0jeghub3z4l">
          <a href="/" className="a0zkuholl29h">
            {site.logo?.url ? <img src={site.logo.url} alt={getMediaAlt(site.logo, siteName)} style={{height: '32px'}} /> : siteName}
          </a>
          <nav className="unm16qrji4zx">
            <a href="/">Home</a>
            {site.pages?.map((p, i) => (
              <a key={i} href={`/${p.slug}`}>{p.title}</a>
            ))}
          </nav>
        </div>
      </header>

      <article className="h0wzelx8g7hy">
        <header className="bsjet6dktmg0">
          {page.hero_badge && <span className="d2o81os5a4xt">{page.hero_badge}</span>}
          <h1>{page.hero_title || page.title}</h1>
          {page.hero_subtitle && <p className="l7cmx4uakyo9">{page.hero_subtitle}</p>}
        </header>

        {page.hero_image?.url && (
          <img src={page.hero_image.url} alt={getMediaAlt(page.hero_image, page.title)} className="qy23bj4wen4j" />
        )}

        {page.content && (
          <div className="u2y29hqastdk" dangerouslySetInnerHTML={{ __html: page.content }} />
        )}

        {page.sections?.map((section, index) => (
          <div key={section.id || index} className="shi3h3zikuco">
            {section.heading && <h2>{section.heading}</h2>}
            {section.text && <div className="k13f4l9v76ms" dangerouslySetInnerHTML={{ __html: section.text }} />}
            {section.image?.url && <img src={section.image.url} alt={getMediaAlt(section.image, section.heading || '')} />}
            {section.cta_text && section.cta_link && (
              <a href={section.cta_link} className="leajq29vc8be">{section.cta_text}</a>
            )}
          </div>
        ))}

        {page.cta_text && page.cta_link && (
          <div style={{textAlign: 'center', marginTop: '3rem'}}>
            <a href={page.cta_link} className="leajq29vc8be">{page.cta_text}</a>
          </div>
        )}
        {page.FAQ && page.FAQ.length > 0 && (
          <div className="mrjvehsid9jm">
            {page.faq_title && <h2>{page.faq_title}</h2>}
            {page.FAQ.map((item, index) => (
              <div key={item.id || index} className="nxyaqfxw54te">
                <div className="syc2euwb5z94">{item.question}</div>
                <div className="l0vlemdw5kxc">{item.answer}</div>
              </div>
            ))}
          </div>
        )}
      </article>

      <footer className="ytfch0wzt14f">
        {site.footer_text || `© ${new Date().getFullYear()} ${siteName}`}
      </footer>
    </div>
  )
}

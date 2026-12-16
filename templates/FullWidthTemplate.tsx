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
  .htbi70mrhxhc {
    font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
    background: #0a0a0a;
    color: #fff;
    min-height: 100vh;
  }

  .pdik4zdro7a6 {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    padding: 1.5rem 3rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    z-index: 100;
    background: rgba(10, 10, 10, 0.9);
    backdrop-filter: blur(20px);
  }

  .zrcrftx1nvtj {
    font-size: 1.25rem;
    font-weight: 700;
    color: #fff;
    text-decoration: none;
  }

  .kng2av1ld0eo {
    display: flex;
    gap: 2.5rem;
    align-items: center;
  }

  .kng2av1ld0eo a {
    color: rgba(255,255,255,0.7);
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 500;
    transition: color 0.3s;
  }

  .kng2av1ld0eo a:hover {
    color: #fff;
  }

  .ppsmivko0lyp {
    min-height: 100vh;
    display: flex;
    align-items: center;
    position: relative;
    overflow: hidden;
  }

  .app6rdlbnu0x {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
  }

  .v4wh9la26htj {
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.7) 50%, rgba(10,10,10,0.3) 100%);
  }

  .qc34jwrct1yt {
    position: relative;
    padding: 0 3rem;
    max-width: 50%;
  }

  .i1g7b25ak9y2 {
    display: inline-block;
    background: linear-gradient(135deg, #ff6b6b, #ff8e53);
    color: #fff;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-bottom: 1.5rem;
  }

  .ppsmivko0lyp h1 {
    font-size: 4.5rem;
    font-weight: 700;
    line-height: 1.05;
    margin-bottom: 1.5rem;
    letter-spacing: -0.03em;
  }

  .ppsmivko0lyp p {
    font-size: 1.25rem;
    color: rgba(255,255,255,0.7);
    line-height: 1.7;
    margin-bottom: 2.5rem;
    max-width: 500px;
  }

  .x8ctqzjjlesl {
    display: inline-block;
    background: #fff;
    color: #0a0a0a;
    padding: 1rem 2.5rem;
    font-size: 1rem;
    font-weight: 600;
    text-decoration: none;
    transition: transform 0.3s, box-shadow 0.3s;
  }

  .x8ctqzjjlesl:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(255,255,255,0.2);
  }

  .ynm7n1h05xaf {
    background: transparent;
    border: 1px solid rgba(255,255,255,0.3);
    color: #fff;
    margin-left: 1rem;
  }

  .ynm7n1h05xaf:hover {
    background: rgba(255,255,255,0.1);
    box-shadow: none;
  }

  .u0vv9n5e9br9 {
    min-height: 100vh;
    display: flex;
    position: relative;
  }

  .u0vv9n5e9br9:nth-child(even) {
    flex-direction: row-reverse;
  }

  .iy8cssd528pp {
    width: 50%;
    background-size: cover;
    background-position: center;
  }

  .lika01mcmrvz {
    width: 50%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 4rem 5rem;
    background: #0a0a0a;
  }

  .u0vv9n5e9br9:nth-child(even) .lika01mcmrvz {
    background: #111;
  }

  .u0vv9n5e9br9 h2 {
    font-size: 3rem;
    font-weight: 700;
    margin-bottom: 1.5rem;
    letter-spacing: -0.02em;
  }

  .qgci4yui5grx {
    font-size: 1.125rem;
    color: rgba(255,255,255,0.7);
    line-height: 1.8;
  }

  .u0vv9n5e9br9 .x8ctqzjjlesl {
    margin-top: 2.5rem;
    align-self: flex-start;
  }

  .s9hh382yktko {
    padding: 6rem 3rem;
    max-width: 900px;
    margin: 0 auto;
  }

  .s9hh382yktko h2 {
    font-size: 2rem;
    margin-bottom: 1.5rem;
  }

  .oy8cwo7naq7t {
    font-size: 1.125rem;
    line-height: 1.9;
    color: rgba(255,255,255,0.8);
  }

  .oy8cwo7naq7t h2, .oy8cwo7naq7t h3 {
    color: #fff;
    margin: 2.5rem 0 1rem;
  }

  .oy8cwo7naq7t p {
    margin-bottom: 1.5rem;
  }

  .oy8cwo7naq7t a {
    color: #ff8e53;
  }

  .l5c3aj3brf5v {
    background: #050505;
    padding: 4rem 3rem;
    text-align: center;
  }

  .omlz75xg7a4o {
    color: rgba(255,255,255,0.4);
    font-size: 0.875rem;
  }

  .of8uxgw60ivh {
    padding: 6rem 3rem;
    background: #111;
  }

  .ykd97mz33wol {
    max-width: 900px;
    margin: 0 auto;
  }

  .of8uxgw60ivh h2 {
    font-size: 2.5rem;
    font-weight: 700;
    margin-bottom: 3rem;
    text-align: center;
  }

  .m4rj409y9ajx {
    background: #1a1a1a;
    border: 1px solid #222;
    padding: 1.5rem 2rem;
    margin-bottom: 1rem;
  }

  .txi644mvorzl {
    font-size: 1.125rem;
    font-weight: 600;
    color: #fff;
    margin-bottom: 0.75rem;
  }

  .ayhr9if989u0 {
    color: rgba(255,255,255,0.6);
    line-height: 1.7;
  }

  @media (max-width: 1024px) {
    .ppsmivko0lyp h1 { font-size: 3rem; }
    .qc34jwrct1yt { max-width: 70%; }
    .u0vv9n5e9br9 { flex-direction: column !important; min-height: auto; }
    .iy8cssd528pp { width: 100%; height: 50vh; }
    .lika01mcmrvz { width: 100%; padding: 3rem 2rem; }
    .u0vv9n5e9br9 h2 { font-size: 2rem; }
  }

  @media (max-width: 768px) {
    .ppsmivko0lyp h1 { font-size: 2.25rem; }
    .qc34jwrct1yt { max-width: 100%; padding: 0 1.5rem; }
    .kng2av1ld0eo { display: none; }
    .pdik4zdro7a6 { padding: 1rem 1.5rem; }
    .ynm7n1h05xaf { margin-left: 0; margin-top: 1rem; display: block; }
  }
`

export default function FullWidthTemplate({ page, site }: { page: PageData; site: SiteData }) {
  const siteName = site.site_name || site.name

  return (
    <div className="htbi70mrhxhc">
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <header className="pdik4zdro7a6">
        <a href="/" className="zrcrftx1nvtj">
          {site.logo?.url ? <img src={site.logo.url} alt={getMediaAlt(site.logo, siteName)} style={{height: '36px'}} /> : siteName}
        </a>
        <nav className="kng2av1ld0eo">
          <a href="/">Home</a>
          {site.pages?.map((p, i) => (
            <a key={i} href={`/${p.slug}`}>{p.title}</a>
          ))}
          {site.redirect_link && (
            <a href={site.redirect_link} className="x8ctqzjjlesl" style={{padding: '0.6rem 1.5rem', fontSize: '0.85rem'}}>
              {site.register_text || 'Sign Up'}
            </a>
          )}
        </nav>
      </header>

      <section className="ppsmivko0lyp">
        {page.hero_image?.url && (
          <div className="app6rdlbnu0x" style={{ backgroundImage: `url(${page.hero_image.url})` }} />
        )}
        <div className="v4wh9la26htj" />
        <div className="qc34jwrct1yt">
          {page.hero_badge && <span className="i1g7b25ak9y2">{page.hero_badge}</span>}
          <h1>{page.hero_title || page.title}</h1>
          {page.hero_subtitle && <p>{page.hero_subtitle}</p>}
          <div>
            {page.cta_text && page.cta_link && (
              <a href={page.cta_link} className="x8ctqzjjlesl">{page.cta_text}</a>
            )}
            {site.login_text && site.redirect_link && (
              <a href={site.redirect_link} className="x8ctqzjjlesl ynm7n1h05xaf">{site.login_text}</a>
            )}
          </div>
        </div>
      </section>

      {page.content && (
        <div className="s9hh382yktko">
          <div className="oy8cwo7naq7t" dangerouslySetInnerHTML={{ __html: page.content }} />
        </div>
      )}

      {page.sections?.map((section, index) => (
        <section key={section.id || index} className="u0vv9n5e9br9">
          {section.image?.url ? (
            <div className="iy8cssd528pp" style={{ backgroundImage: `url(${section.image.url})` }} />
          ) : (
            <div className="iy8cssd528pp" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)' }} />
          )}
          <div className="lika01mcmrvz">
            {section.heading && <h2>{section.heading}</h2>}
            {section.text && <div className="qgci4yui5grx" dangerouslySetInnerHTML={{ __html: section.text }} />}
            {section.cta_text && section.cta_link && (
              <a href={section.cta_link} className="x8ctqzjjlesl">{section.cta_text}</a>
            )}
          </div>
        </section>
      ))}

      {page.FAQ && page.FAQ.length > 0 && (
        <section className="of8uxgw60ivh">
          <div className="ykd97mz33wol">
            {page.faq_title && <h2>{page.faq_title}</h2>}
            {page.FAQ.map((item, index) => (
              <div key={item.id || index} className="m4rj409y9ajx">
                <div className="txi644mvorzl">{item.question}</div>
                <div className="ayhr9if989u0">{item.answer}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      <footer className="l5c3aj3brf5v">
        <p className="omlz75xg7a4o">
          {site.footer_text || `© ${new Date().getFullYear()} ${siteName}. All rights reserved.`}
        </p>
      </footer>
    </div>
  )
}

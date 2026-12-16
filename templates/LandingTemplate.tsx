import React, {useEffect, useState} from 'react'
import Head from "next/head";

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

interface FooterImage {
  id?: number
  link?: string
  alt?: string
  image_alt?: string
  image?: string | MediaFile | MediaFile[] | null
}

interface PageData {
  // Базові поля
  name: string
  html_head?: string
  htmlHead?: string
  htmlhead?: string
  url: string
  template?: string
  language_code: string
  allow_indexing: boolean
  redirect_404s_to_homepage: boolean
  use_www_version: boolean
  breadcrumbs?: boolean
  seo_title?: string
  seoTitle?: string
  seo_description?: string
  seoDescription?: string


  // Уніфіковані поля шаблонів
  site_name?: string
  hero_title?: string
  heroTitle?: string
  hero_subtitle?: string
  heroSubtitle?: string
  heroImage?: string | MediaFile | MediaFile[] | null
  hero_image?: string | MediaFile | MediaFile[] | null
  hero_badge?: string
  cta_text?: string
  logo?: { url: string; name?: string; alt?: string; alternativeText?: string } | null
  accent_color?: string
  tagline?: string
  features_list?: string
  footer_text?: string
  popup_text?: string
  popupText?: string
  faq_title?:string
  login_text?: string
  register_text?: string
  slots_title?: string
  bonus_title?: string
  get_bonus_btn_text?: string
  redirect_link?: string
  home_name?: string

  // Колірні теми
  main_background?: string
  secondary_background?: string
  button_background?: string
  button_text?: string
  button_text_color?: string
  text_color?: string
  color_highlight_text?: string
  color_main_btn_text?: string

  // Rich text content
  content?: string

  // Repeatable components


  // Metadata
  _generated_at?: string
  _version?: string

  // Allow any other fields
  [key: string]: any
  cta_link?: string
  sections?: ContentSection[]
  FAQ?: { id?: number; question: string; answer: string }[]
  faq?: { id?: number; question: string; answer: string }[]
  footer_images?: FooterImage[]
  footerImages?: FooterImage[]
}

interface SiteData {
  // Базові поля
  name: string
  html_head?: string
  htmlHead?: string
  htmlhead?: string
  url: string
  template?: string
  language_code: string
  allow_indexing: boolean
  redirect_404s_to_homepage: boolean
  use_www_version: boolean
  breadcrumbs?: boolean
  seo_title?: string
  seoTitle?: string
  seo_description?: string
  seoDescription?: string

  // Уніфіковані поля шаблонів
  site_name?: string
  hero_title?: string
  heroTitle?: string
  hero_subtitle?: string
  heroSubtitle?: string
  heroImage?: string | MediaFile | MediaFile[] | null
  hero_image?: string | MediaFile | MediaFile[] | null
  hero_badge?: string
  cta_text?: string
  logo?: { url: string; name?: string } | null
  accent_color?: string
  tagline?: string
  features_list?: string
  footer_text?: string
  popup_text?: string
  popupText?: string
  faq_title?:string
  login_text?: string
  register_text?: string
  slots_title?: string
  bonus_title?: string
  get_bonus_btn_text?: string
  redirect_link?: string
  home_name?: string

  // Колірні теми
  main_background?: string
  secondary_background?: string
  button_background?: string
  button_text?: string
  button_text_color?: string
  text_color?: string
  color_highlight_text?: string
  color_main_btn_text?: string

  // Rich text content
  content?: string

  // Repeatable components


  // Metadata
  _generated_at?: string
  _version?: string

  // Allow any other fields
  [key: string]: any
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
  
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  html, body {
  
  width: 100%;
}

  body {
    font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    background: var(--background);
    color: var(--foreground);
    line-height: 1.6;
  }

  .bek3ssh9f48z {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
  }

  /* Header Styles */
  .s6mb8jqr2exq {
    position: sticky;
    top: 0;
    z-index: 50;
    background: var(--secondary);
    backdrop-filter: blur(12px);
   
  }

  .ivjehnm42mv2 {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem 0;
  }
  
  .sx90k69je8z1 {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .hm7xe0jpisck{
    width: 100%;
    height: 45px;
  }
  .logo-icon {
    width: 2rem;
    height: 2rem;
    color: var(--button-bg);
  }

  .z9ukwh3okzzs {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--button-bg);
  }

  .mx6rfmgn5qng {
    display: flex;
    gap: 0.75rem;
  }

  .f48ywad1a1zp,
  .l8pkqhrrlnnn {
    display: none;
    align-items: center;
    justify-content: center;
    width: 2.5rem;
    height: 2.5rem;
    border: 1px solid var(--border);
    border-radius: 0.5rem;
    background: transparent;
    color: var(--foreground);
    cursor: pointer;
  }

  .u9v05zkhoy9c {
    padding: 0.5rem 1.5rem;
    font-weight: 600;
    border-radius: calc(var(--radius) * 1);
    cursor: pointer;
    transition: all 0.3s;
    border: none;
    font-size: 0.95rem;
  }

  .y2krqyij3ljf {
    background: transparent;
    border: 1px solid var(--primary);
    color: var(--primary);
  }

  .y2krqyij3ljf:hover {
    background: var(--primary);
    color: var(--primary-foreground);
  }

  .kla883dzym7j {
    background: var(--button-bg);
    color: var(--button-text-color);
  }

  .kla883dzym7j:hover {
    opacity: 0.9;
  }

  .kl3ft5s9e9sp {
    padding: 1rem 2rem;
    font-size: 1.125rem;
  }

  /* Navigation Styles */
  .db9f9vn57di1 li{
    list-style-type: none;
  }

  .db9f9vn57di1 {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2rem;
    overflow-x: auto;
     color: var(--primary);
  }

  .wt78kpyrjhlg {
    position: relative;
  }

  .o5sw273gx6ts {
    color: var(--muted-foreground);
    text-decoration: none;
    font-weight: 500;
    white-space: nowrap;
    transition: color 0.3s;
    display: flex;
    align-items: center;
    gap: 0.25rem;
  }

  .o5sw273gx6ts:hover {
    color: var(--primary);
  }

  .z61vt6kplzht {
    font-size: 10px;
    transition: transform 0.3s;
  }

  .wt78kpyrjhlg:hover .z61vt6kplzht {
    transform: rotate(180deg);
  }

  .e785tfcxd9e2 {
    position: absolute;
    top: 100%;
    left: 0;
    background: var(--secondary);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 0.5rem 0;
    min-width: 200px;
    z-index: 1000;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
    transition: all 0.3s ease;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  }

  .wt78kpyrjhlg:hover .e785tfcxd9e2 {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }

  .e785tfcxd9e2 a {
    display: block;
    color: var(--muted-foreground);
    text-decoration: none;
    padding: 0.5rem 1rem;
    transition: all 0.3s;
    white-space: nowrap;
  }

  .e785tfcxd9e2 a:hover {
    background: var(--accent);
    color: var(--primary);
  }

  .ohfsxy9ff68b .db9f9vn57di1 {
    padding: 1rem 0;
    font-size: 0.875rem;
  }

  .ohfsxy9ff68b .o5sw273gx6ts {
    font-size: 0.875rem;
  }


  /* Hero Banner Styles */
  .f0oj1ma398dk {
    background: var(--background);
    color: var(--foreground);
    padding: 1rem 0 0;
  }

  .n2eo4p0oat20 {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    color: var(--foreground);
    font-size: 1rem;
    font-weight: 500;
    line-height: 1.5;
  }

  .n2eo4p0oat20 a {
    color: var(--primary);
    text-decoration: none;
    transition: color 0.2s ease;
  }

  .n2eo4p0oat20 a:hover {
    color: color-mix(in srgb, var(--primary) 82%, #000);
  }

  .msj9m0xwvd2d,
  .u3qy50jldgli {
    color: var(--foreground);
  }

  .yp0fblpmfvhk {
    position: relative;
    width: 100%;
    height: auto;
    overflow: hidden;
    padding: 5rem;
    background-size: cover;
    background-position: center center; 
  }

  .qwmu71vszuwb {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .idqu1so85bmd {
    position: absolute;
    inset: 0;
    
  }
  
  .hj5otlwsezgs { 
    position: absolute;
    background: linear-gradient(180deg, rgba(25, 25, 25, 0.00) 0%, #191919 100%); 
    height: 30px;
    width: 100%;
    bottom: -1px; 
    left: 0;
    z-index: 1; 
  }
  
  .ymkbbb1q39al{
    background: rgba(0, 0, 0, 0.75);
    padding: 1.5rem;
    border-radius: 1rem;
    margin-bottom:1rem;
  }

  .tuubdddne94y {
    position: relative;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    max-width: 40rem;
  }
 

  .g4aw0t2mq0kc {
    display: inline-block;
    background: rgba(0, 0, 0, 0.8);
    color: var(--primary);
    padding: 0.25rem 1rem;
    border-radius: 9999px;
    font-size: 0.875rem;
    font-weight: 600;
    margin-bottom: 1rem;
    width: fit-content;
  }

  .cad3f3zpmizn {
    font-size: 3.5rem;
    font-weight: 700;
    color: var(--primary);
    margin-bottom: 1rem;
    line-height: 1.1;
  }

  .rx7v5kw9g4qz {
   
  }

  .tcbj12vobfp9 {
    font-size: 1.25rem;
    color: var(--primary);
    margin-bottom: 0.5rem;
  }

  .iicbr56eroku {
    color: var(--muted-foreground);
    margin-bottom: 2rem;
  }

  .gwyvqcvuehsf {
    background: var(--cta-bg);
    box-shadow: 0 0 30px hsla(var(--button-bg), 0.4);
  }

  .z0zy028iu9du .c5ypb7vmm7s3 {
    background: var(--cta-bg);
  }
  
  .c5ypb7vmm7s3{
     color: var(--color-main-btn);
     box-shadow: 0 0 10px var(--primary);
  }

  /* Slots Section */
  .kin2ura5x31z {
    padding: 2rem 0 4rem;
    background: var(--background);
  }
  
 .n53qasgyrn1v {
    background: #00000070;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    gap: 1rem;
    border-radius: 1rem;
}

  .rmk9wuf39za3 {
    line-height: 1.25;
    text-align: center;
    font-size: 2rem;
    font-weight: 700;
    color: var(--primary);
    margin-bottom: 2rem;
  }

  .uywdbku6hs30 {
    position: relative;
  }

  .zoss1h3dz9go {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 10;
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 50%;
    padding: 0.5rem;
    cursor: pointer;
    transition: all 0.3s;
  }

  .zoss1h3dz9go:hover {
    background: var(--secondary);
  }

  .zoss1h3dz9go:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }

  .kwvbzr0achbo {
    left: -1rem;
  }

  .cy8ym65pfu9a {
    right: -1rem;
  }

  .uil4gyublrn8 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
    padding: 0 2rem;
  }

  .flfv633kwmtp {
    position: relative;
    border-radius: 0.75rem;
    overflow: hidden;
    cursor: pointer;
    transition: transform 0.3s;
  }

  .flfv633kwmtp:hover {
    transform: scale(1.05);
  }

  .hiaj54pu50vx {
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
  }

  .b59yc52hb36v {
    position: absolute;
    inset: 0;
    background: hsla(var(--background), 0.8);
    opacity: 0;
    transition: opacity 0.3s;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
  }

  .flfv633kwmtp:hover .b59yc52hb36v {
    opacity: 1;
  }

  .px2q8zkiibyi {
    color: var(--primary);
    font-weight: 700;
    font-size: 1.125rem;
  }

  /* Bonuses Section */
  .fozcfa7vv1rl {
    padding: 2rem 0 4rem;
    background: var(--secondary);
  }

  .e08tb3a9zgiq {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
    padding: 0 2rem;
  }

  .zdahfes56mav {
    display: flex;
    flex-direction: column;
    height: 100%;
    border-radius: 0.75rem;
    overflow: hidden;
    border: 1px solid var(--border);
    transition: all 0.3s;
    background: var(--background);
  }
  .zdahfes56mav img{
    max-width: 100%;
    max-height: 80px;
    object-fit: cover;
  }

  .zdahfes56mav:hover {
    border-color: var(--primary);
    box-shadow: 0 0 20px hsla(var(--primary), 0.2);
  }

  .w2hmryyawunv {
    height: 6rem;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #00000070;
  }

  .xfyz55h8r3zs {
    width: 3rem;
    height: 3rem;
    color: white;
  }

  .rdgrwf263ylk {
    padding: 1rem;
    display: flex;
    flex-direction: column;
    flex: 1;
    text-align: center;
    background: var(--background);
    border-radius: 0 0 0.75rem 0.75rem;
  }

  .fo49kfmhwlxv {
    color: var(--primary);
    font-weight: 700;
    font-size: 1.125rem;
    margin-bottom: 0.25rem;
  }

  .bonus-text {
    color: var(--button-bg);
    font-size: 0.875rem;
    font-weight: 600;
    margin-bottom: 0.75rem;
  }

  .rdgrwf263ylk .u9v05zkhoy9c {
    margin-top: auto;
    border-radius: 0.5rem;
  }

  /* Custom Content Section */
  .o3bze0t1x5so {
    padding: 2rem 0;
    background: var(--background);
  }

  .nhvti4bbixt4 {
    max-width: none;
    margin: 0 auto;
    padding: 0 2rem; /* aligned with .uil4gyublrn8 / .e08tb3a9zgiq */
    color: var(--foreground);
    line-height: 1.5;
    font-size: 1rem;
  }

  .nhvti4bbixt4 h1, .nhvti4bbixt4 h2, .nhvti4bbixt4 h3, .nhvti4bbixt4 h4 {
    line-height: 1.25;
    color: var(--primary);
    margin: 1.5rem 0 0.75rem;
    font-weight: 700;
    text-align: center;
  }

  .nhvti4bbixt4 h1 { font-size: 2.5rem; }
  .nhvti4bbixt4 h2 { font-size: 2rem; }
  .nhvti4bbixt4 h3 { font-size: 1.5rem; }

  .nhvti4bbixt4 p {
    margin-bottom: 1rem;
    color: var(--muted-foreground);
    line-height: 1.5;
    font-size: 1rem;
    font-weight: 200;
  }

  .nhvti4bbixt4 a {
    color: var(--button-bg);
    text-decoration: underline;
  }

  .nhvti4bbixt4 a:hover {
    opacity: 0.8;
  }

  .nhvti4bbixt4 img {
    display: block;
    max-width: 100%;
    height: auto;
    object-fit: contain;
    border-radius: 0.5rem;
  }

  .nhvti4bbixt4 ul, .nhvti4bbixt4 ol {
    margin: 1rem 0;
    padding-left: 1.25rem;
    color: var(--muted-foreground);
  }

  .nhvti4bbixt4 table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    margin: 1rem 0;
    background: var(--background);
    border-radius: 10px;
    overflow: hidden;
  }

  .nhvti4bbixt4 thead th {
    background: var(--secondary);
    color: var(--primary);
    text-align: left;
    font-weight: 700;
    font-size: 1rem;
    line-height: 1.4;
    padding: 1rem;
  }

  .nhvti4bbixt4 tbody td {
    color: var(--muted-foreground);
    font-size: 1.05rem;
    line-height: 1.45;
    padding: 0.95rem 1rem;
    vertical-align: top;
    transition: background-color 0.2s ease;
  }

  .nhvti4bbixt4 thead tr {
    border-bottom: 1px solid var(--border);
  }

  .nhvti4bbixt4 tbody tr:not(:last-child) td {
    border-bottom: 1px solid var(--border);
  }

  .nhvti4bbixt4 tbody tr:hover td {
    background: var(--secondary);
    box-shadow: inset 0 0 0 9999px rgba(255, 255, 255, 0.06);
    color: var(--foreground);
  }

 

  .nhvti4bbixt4 li {
    margin-bottom: 0.25rem;
  }

  .nhvti4bbixt4 blockquote {
    border-left: 4px solid var(--primary);
    padding-left: 1.5rem;
    margin: 1.5rem 0;
    font-style: italic;
    color: var(--muted-foreground);
  }
  .d0po1qqernwd {
    padding: 0 0 4rem 0;
    background: var(--background);
  }
  .d0po1qqernwd .nhvti4bbixt4{
    line-height: unset;
  } 
  
  .w6vp28aek6sp {
    line-height: 1.25;
    font-size: 2rem;
    font-weight: 700;
    color: var(--primary);
    text-align: center;
  }
  
  .ngwc6z4y74yn {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
  
  .dh09vyqm4nip {
    background: var(--card);
    border-radius: 1.75rem;
    padding: 1rem;
    cursor: pointer;
    box-shadow: 0 0 5px var(--primary);
    transition: all 0.3s ease;
  }
  
  .zp5mbz1cx05j {
    font-size: 1.125rem;
    font-weight: 700;
    color: var(--primary);
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
    transition: background 0.3s ease;
  }
  
  .zp5mbz1cx05j:hover {
    background-color: var(--secondary);
  }
  
  .urbl0iq6ntsc {
    padding: 0; 
    color: var(--muted-foreground);
    line-height: 1.6;
    height: 0;
    overflow: hidden;
    opacity: 0;
    transition: height 0.3s ease-out, opacity 0.3s ease-out;
    max-height: 1000px; 
  }
  
  .urbl0iq6ntsc.u6b2elpl28w4 {
    height: auto;
    opacity: 1;
  }
  
  .u588li3ej2gn {
    display: flex;
    margin-left: 1rem;
    transition: transform 0.3s ease;
  }
  
  .u588li3ej2gn svg {
    transition: transform 0.3s ease;
  }
  
  
  
  .u588li3ej2gn.u6b2elpl28w4 {
    transform: rotate(180deg); 
  }


  /* Footer */
  .ohfsxy9ff68b {
    background: var(--secondary);
    border-top: 1px solid var(--border);
    padding: 2rem 0 7rem 0;
  }

  .fyk2si52m9oz {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .lwkqttbtazfj {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1.5rem;
  }

  .hqnl8yajanoi {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    flex-wrap: wrap;
  }

  .cwgbd9r9ogk4 {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--muted-foreground);
    font-size: 0.875rem;
  }

  .a8udob1mvfvs {
    display: flex;
    align-items: center;
    line-height: 0;
    transition: opacity 0.2s ease;
  }

  .a8udob1mvfvs:hover {
    opacity: 0.8;
  }

  .mhnezltgu0oh {
    display: block;
    max-width: 160px;
    max-height: 42px;
    object-fit: contain;
  }

  .mul5esvcokpi {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
    border: 2px solid hsl(0 84% 60%);
    color: hsl(0 84% 60%);
    font-weight: 700;
    font-size: 0.875rem;
  }

  .w605w7v00bof {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    flex-wrap: wrap;
  }

  .wgsijiehndgx {
    color: var(--muted-foreground);
    text-decoration: none;
    font-size: 0.875rem;
    transition: color 0.3s;
  }

  .wgsijiehndgx:hover {
    color: var(--primary);
  }
  
  .c5n5cl6u4hfj {
    position: relative;
    list-style-type: none;
  }

  .jew6x6raomri {
    position: absolute;
    top: 100%;
    left: 0;
    background: var(--secondary);
    
    border-radius: 8px;
    padding: 0.5rem 0;
    min-width: 160px;
    z-index: 1000;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
    transition: all 0.3s ease;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  }

  .c5n5cl6u4hfj:hover .jew6x6raomri {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }

  .jew6x6raomri a {
    display: block;
    color: var(--muted-foreground);
    text-decoration: none;
    padding: 0.5rem 1rem;
    transition: all 0.3s;
    white-space: nowrap;
  }

  .jew6x6raomri a:hover {
    background: var(--accent);
    color: var(--primary);
  }

  .wl6g524epvc6 {
    padding-top: 1.5rem;
    border-top: 1px solid var(--border);
    text-align: center;
  }

  .mejkjy9uvkhh {
    color: var(--muted-foreground);
    font-size: 0.875rem;
  }

  /* Bonus Popup */
  .z0zy028iu9du {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 50;
    background: var(--card);
    border-top: 1px solid hsla(var(--primary), 0.3);
    box-shadow: 0 -2px 15px var(--primary);
    animation: slideUp 0.3s ease-out;
  }

  .z0zy028iu9du.qbu7ge39a882 {
    display: none;
  }

  @keyframes slideUp {
    from {
      transform: translateY(100%);
    }
    to {
      transform: translateY(0);
    }
  }

  .bql0agln3eif {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem;
    gap: 1rem;
  }

  .btnoprty4u0k {
    font-size: 1.125rem;
    font-weight: 700;
    color: var(--primary);
    flex: 1;
    text-align: center;
  }

  .n10ymk424hks {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .gkagqssln8nr {
    padding: 0.25rem;
    color: var(--muted-foreground);
    background: transparent;
    border: none;
    cursor: pointer;
    transition: color 0.3s;
  }

  .gkagqssln8nr:hover {
    color: var(--foreground);
  }

  /* Responsive */
  .landing-faq {
    padding: 6rem 2rem;
    background: #fff;
    color: #333;
  }

  .landing-faq-inner {
    max-width: 800px;
    margin: 0 auto;
  }

  .landing-faq h2 {
    font-size: 2.5rem;
    color: #1a1a1a;
    text-align: center;
    margin-bottom: 3rem;
  }

  .landing-faq-item {
    background: #f8f9fa;
    border-radius: 12px;
    padding: 1.5rem 2rem;
    margin-bottom: 1rem;
  }

  .landing-faq-question {
    font-size: 1.125rem;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 0.75rem;
  }

  .landing-faq-answer {
    color: #555;
    line-height: 1.7;
  }

  /* Tablets: slots 2 per row instead of 3+1 */
  @media (max-width: 1100px) {
    .uil4gyublrn8 { grid-template-columns: repeat(2, 1fr); }
  }

  /* Mobile: side paddings halved */
  @media (max-width: 768px) {
    .bek3ssh9f48z { padding: 0 0.5rem; }
    .uil4gyublrn8, .e08tb3a9zgiq, .nhvti4bbixt4 { padding: 0 1rem; }
    .ymkbbb1q39al { padding: 1.5rem 0.75rem; }
    .kwvbzr0achbo { left: -0.5rem; }
    .cy8ym65pfu9a { right: -0.5rem; }
  }

  @media (max-width: 768px) {
    html,
    body {
      overflow-x: hidden;
    }

    .s6mb8jqr2exq {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      backdrop-filter: none;
      z-index: 6000;
    }

    .s6mb8jqr2exq + * {
      margin-top: 150px;
    }

    .ivjehnm42mv2 {
      position: relative;
      flex-direction: column;
      justify-content: center;
      gap: 0.75rem;
      padding: 1rem 3.25rem 1rem;
    }

    .ivjehnm42mv2 .sx90k69je8z1 {
      justify-content: center;
    }

    .mx6rfmgn5qng {
      justify-content: center;
      flex-wrap: wrap;
      order: 2;
    }

    .f48ywad1a1zp {
      display: flex;
      position: absolute;
      top: 1rem;
      right: 0;
      z-index: 1001;
    }

    .vcfjb2dsgekn {
      position: fixed;
      top: 0;
      right: -100%;
      bottom: 0;
      width: min(82vw, 320px);
      height: 100vh;
      min-height: 100dvh;
      max-height: 100dvh;
      padding: 4.5rem 1.25rem 1.25rem;
      background: color-mix(in srgb, var(--secondary) 92%, #000);
      border-left: 1px solid var(--border);
      box-shadow: -18px 0 40px rgba(0, 0, 0, 0.35);
      transition: right 0.25s ease;
      z-index: 5000;
      isolation: isolate;
      overflow-y: auto;
    }

    .vcfjb2dsgekn::before {
      content: '';
      position: absolute;
      inset: 0;
      background: color-mix(in srgb, var(--secondary) 92%, #000);
      z-index: -1;
    }

    .vcfjb2dsgekn.u6b2elpl28w4 {
      right: 0;
    }

    .l8pkqhrrlnnn {
      display: flex;
      position: absolute;
      top: 1rem;
      right: 1rem;
    }

    .db9f9vn57di1 {
      flex-direction: column;
      align-items: flex-start;
      justify-content: flex-start;
      gap: 1rem;
      overflow: visible;
      position: relative;
      z-index: 1;
      background: color-mix(in srgb, var(--secondary) 92%, #000);
    }

    .wt78kpyrjhlg {
      width: 100%;
    }

    .o5sw273gx6ts {
      width: 100%;
      font-size: 1.05rem;
    }

    .e785tfcxd9e2 {
      position: static;
      min-width: 0;
      margin-top: 0.5rem;
      padding: 0 0 0 1rem;
      background: transparent;
      border: 0;
      border-radius: 0;
      box-shadow: none;
      opacity: 1;
      visibility: visible;
      transform: none;
    }

    .cad3f3zpmizn {
      font-size: 2.5rem;
    }

    .yp0fblpmfvhk {
      padding: 2rem 1rem;
    }

    .uil4gyublrn8 {
      grid-template-columns: repeat(2, 1fr);
    }

    .e08tb3a9zgiq {
      grid-template-columns: 1fr;
    }
    .zdahfes56mav {
      min-height: 220px;
      border-radius: 0.75rem;
    }
    .w2hmryyawunv {
      border-radius: 0.75rem 0.75rem 0 0;
    }
    .rdgrwf263ylk {
      border-radius: 0 0 0.75rem 0.75rem;
    }
    .bql0agln3eif{
      padding: 1rem 0;
    }
    .bql0agln3eif .hm7xe0jpisck{
      height: 30px;
    }
    .btnoprty4u0k {
      font-size: 0.775rem;
    }
    .bql0agln3eif .u9v05zkhoy9c{
      font-size: 0.75rem;
    } 
    
      .nhvti4bbixt4 table {
    overflow-x: auto;
    white-space: nowrap;
    display: block;
    text-align:left;
  }
  .nhvti4bbixt4 td, .nhvti4bbixt4 th {
    width: 1%;
  }

    .mx6rfmgn5qng .u9v05zkhoy9c {
      padding: 0.375rem 1rem;
      font-size: 0.875rem;
    }

    .nhvti4bbixt4 {
      font-size: 1rem;
    }

    .nhvti4bbixt4 img {
      float: none !important;
      margin: 1.25rem auto !important;
      max-width: 100%;
      height: auto;
    }

    .ngwc6z4y74yn, .rmk9wuf39za3{
      width: 100%;
    }
    .d0po1qqernwd .bek3ssh9f48z{
      flex-direction: column;
    }
  }
`;

export default function LandingTemplate({ page, site }: { page: PageData; site: SiteData }) {
  const siteName = site.site_name || site.name
  const data: SiteData = require('../data.json')
  const getHtmlHeadContent = () => {
    const pageSlug = page.slug?.replace(/^\/|\/$/g, '')
    const sourcePage = Array.isArray(data.pages)
        ? data.pages.find((item) => item.slug?.replace(/^\/|\/$/g, '') === pageSlug)
        : undefined
    const pageHtmlHead = [sourcePage?.htmlHead, sourcePage?.html_head, sourcePage?.htmlhead, page.htmlHead, page.html_head, page.htmlhead]
        .find((value) => typeof value === 'string' && value.trim())
    const dataHtmlHead = [data.html_head, data.htmlHead, data.htmlhead]
        .find((value) => typeof value === 'string' && value.trim())

    return pageHtmlHead || dataHtmlHead || ''
  }
  const htmlHeadContent = getHtmlHeadContent()
  const extractMetaDescription = (html: string): string => {
    if (!html) return ''
    const descriptionMatch =
        html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["'][^>]*>/i) ||
        html.match(/<meta[^>]*content=["']([^"']*)["'][^>]*name=["']description["'][^>]*>/i)
    return descriptionMatch?.[1]?.trim() || ''
  }
  const pageSeoDescription = page.seoDescription || page.seo_description || ''
  const pageSeoTitle = page.seoTitle || page.seo_title || ''
  const metaDescription = pageSeoDescription || extractMetaDescription(htmlHeadContent)

  // Функція для парсингу htmlHeadContent
  const renderHeadTags = (html: string) => {
    const normalizeAttributeName = (name: string) => {
      if (name === 'charset') return 'charSet'
      if (name === 'http-equiv') return 'httpEquiv'
      if (name === 'crossorigin') return 'crossOrigin'
      return name
    }

    const parseAttributes = (source: string) => {
      const attrs: Record<string, string | boolean> = {}
      const attrRegex = /([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g
      let match: RegExpExecArray | null

      while ((match = attrRegex.exec(source)) !== null) {
        const name = normalizeAttributeName(match[1].toLowerCase())
        attrs[name] = match[2] ?? match[3] ?? match[4] ?? true
      }

      return attrs
    }

    const tags: React.ReactNode[] = []
    const seenHeadTags = new Set<string>()
    const tagRegex = /<script\b([^>]*)>([\s\S]*?)<\/script>|<(meta|link)\b([^>]*)\/?>/gi
    let match: RegExpExecArray | null

    while ((match = tagRegex.exec(html)) !== null) {
      const isScript = match[1] !== undefined
      const tagName = isScript ? 'script' : match[3]?.toLowerCase()
      const attrs = parseAttributes(isScript ? match[1] : match[4])
      const key = tags.length

      if (tagName === 'meta') {
        const metaName = typeof attrs.name === 'string' ? attrs.name.toLowerCase() : ''
        const metaProperty = typeof attrs.property === 'string' ? attrs.property.toLowerCase() : ''
        const metaHttpEquiv = typeof attrs.httpEquiv === 'string' ? attrs.httpEquiv.toLowerCase() : ''
        const metaContent = typeof attrs.content === 'string' ? attrs.content.toLowerCase() : ''
        const metaKey = metaName || metaProperty || metaHttpEquiv || (attrs.charSet ? 'charset' : '')
        const metaDedupKey = metaKey ? `meta:${metaKey}:${metaContent}` : `meta:${key}`
        if (metaName === 'description') continue
        if (seenHeadTags.has(metaDedupKey)) continue
        seenHeadTags.add(metaDedupKey)
        tags.push(<meta key={metaDedupKey} {...attrs} />)
      }

      if (tagName === 'link') {
        const linkRel = typeof attrs.rel === 'string' ? attrs.rel.toLowerCase() : ''
        const linkHreflang = typeof attrs.hrefLang === 'string' ? attrs.hrefLang : typeof attrs.hreflang === 'string' ? attrs.hreflang : ''
        const linkKey = linkRel === 'canonical' ? 'link:canonical' : `link:${linkRel}:${linkHreflang.toLowerCase()}:${attrs.href || key}`
        if (seenHeadTags.has(linkKey)) continue
        seenHeadTags.add(linkKey)
        tags.push(<link key={linkKey} {...attrs} />)
      }

      if (tagName === 'script') {
        tags.push(
            <script
                key={key}
                {...attrs}
                dangerouslySetInnerHTML={{ __html: match[2] || '' }}
            />
        )
      }
    }

    return tags
  };


  // Отримуємо кольори з data або використовуємо дефолтні
  const mainBackground = data.main_background || '#1a202c' // default dark blue
  const secondaryBackground = data.secondary_background || '#2d3748' // default darker blue
  const buttonBackground = data.button_background || '#f59e0b' // default amber
  const ctaBackground = data.cta_background || buttonBackground
  const buttonText = data.button_text || '#1a202c' // default dark
  const buttonTextColor = data.button_text_color || data.button_text || '#1a202c'
  const textColor = data.text_color || '#f7fafc' // default light
  const colorHighlightText = data.color_highlight_text || '#f59e0b'
  const colorMainBtnText = data.color_main_btn_text || 'fff'

  const heroTitle = page.heroTitle || page.hero_title || data.heroTitle || data.hero_title || 'Get 200% Bonus'
  const heroSubtitle = page.heroSubtitle || page.hero_subtitle || data.heroSubtitle || data.hero_subtitle || 'Up to €1,000 + 100 Free Spins'
  const pageHeroBadge = Object.prototype.hasOwnProperty.call(page, 'heroBadge') ? page.heroBadge : page.hero_badge
  const heroBadge = typeof pageHeroBadge === 'string' ? pageHeroBadge.trim() : ''
  const ctaText = data.cta_text || 'Play Now'
  const [showPopup, setShowPopup] = useState(false)
  const [isPopupDismissed, setIsPopupDismissed] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pagePopupText = [page.popupText, page.popup_text].find((value) => typeof value === 'string' && value.trim())
  const dataPopupText = [data.popupText, data.popup_text].find((value) => typeof value === 'string' && value.trim())
  const popupText = pagePopupText || dataPopupText || '🎁 Welcome Bonus: 100% up to $500 + 200 Free Spins!'
  // New variable
  const normalizeUrl = (url?: string) => {
    if (!url) return '#'
    if (/^https?:\/\//i.test(url)) return url
    return `https://${url}`
  }
  const urlSite = data.url || '/'
  const year = new Date().getFullYear();
  const faqTitle = page.faq_title || data.faq_title
  const pageFaqs = Array.isArray(page?.faq) ? page.faq : Array.isArray(page?.FAQ) ? page.FAQ : []
  const dataFaqs = Array.isArray(data?.faq) ? data.faq : Array.isArray(data?.FAQ) ? data.FAQ : []
  const faqs = pageFaqs.length > 0 ? pageFaqs : dataFaqs
  const loginText = data.login_text
  const registerText = data.register_text
  const slotsTitle = data.slots_title
  const bonusTitle = data.bonus_title
  const getBonusBtn = data.get_bonus_btn_text || 'Get Bonus'
  const redirectLink = data.redirect_link || ''
  const showBreadcrumbs = data.breadcrumbs === true
  const homeBreadcrumbName = data.home_name || 'Home'
  const formatBreadcrumbTitle = () => {
    const fallback = page.slug
        ? page.slug.replace(/^\/|\/$/g, '').replace(/[-_]+/g, ' ')
        : page.hero_title || siteName
    let title = page.title || page.hero_title || fallback
    const prefixes = [siteName, data.site_name, data.name, data.url].filter(Boolean) as string[]

    prefixes.forEach((prefix) => {
      const escapedPrefix = prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      title = title.replace(new RegExp(`^${escapedPrefix}[\\s\\-:|]+`, 'i'), '')
    })

    return title.trim() || fallback
  }
  const currentPageTitle = formatBreadcrumbTitle()
  // Генеруємо динамічні стилі з кольорами
  const dynamicStyles = `
    :root {
      --background: ${mainBackground};
      --foreground: ${textColor};
      --card: ${secondaryBackground};
      --primary: ${colorHighlightText};
      --primary-foreground: ${buttonText};
      --secondary: ${secondaryBackground};
      --muted: ${mainBackground};
      --muted-foreground: ${textColor}cc; /* with opacity */
      --border: ${colorHighlightText}33; /* with opacity */
      --radius: 0.5rem;
      --button-bg: ${buttonBackground};
      --cta-bg: ${ctaBackground};
      --button-text: ${buttonText};
      --button-text-color: ${buttonTextColor};
      --color-main-btn: ${colorMainBtnText};
    }
  `;

  useEffect(() => {
    const handleScroll = () => {
      if (!isPopupDismissed && window.scrollY > window.innerHeight * 0.5) {
        setShowPopup(true)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isPopupDismissed])

  const getMediaUrl = (media?: MediaFile | MediaFile[] | string) => {
    if (!media) return ''
    if (typeof media === 'string') return media
    if (Array.isArray(media) && media.length > 0) return media[0].url || ''
    if (typeof media === 'object' && 'url' in media) return media.url || ''
    return ''
  }
  const getMediaAlt = (media?: MediaFile | MediaFile[] | string | null, fallback = '') => {
    if (!media) return fallback
    if (typeof media === 'string') return fallback
    if (Array.isArray(media)) return getMediaAlt(media[0], fallback)
    return media.alt || media.alternativeText || media.name || fallback
  }
  const processedContent = page.content || ''
  const footerImages = (Array.isArray(data.footer_images) ? data.footer_images : data.footerImages || [])
      .map((item, index) => ({
        ...item,
        imageUrl: getMediaUrl(item.image || undefined),
        imageAlt: item.alt || item.image_alt || getMediaAlt(item.image || undefined, `Footer certification ${index + 1}`),
      }))
      .filter((item) => item.imageUrl)

  const backgroundImage = getMediaUrl(page.heroImage || page.hero_image || data.heroImage || data.hero_image || data.main_background_img);

  return (
   <>
     <Head>
       <title>{pageSeoTitle || data.seoTitle || data.seo_title || data.site_name}</title>
       {metaDescription && <meta name="description" content={metaDescription} />}
       <meta name="robots" content={data.allow_indexing ? 'index,follow' : 'noindex,nofollow'} />
       <meta charSet="utf-8" />
       <meta name="viewport" content="width=device-width, initial-scale=1" />
       {/* Вставка всіх тегів з html_head */}
       {htmlHeadContent && renderHeadTags(htmlHeadContent)}
     </Head>
     <style dangerouslySetInnerHTML={{ __html: dynamicStyles }} />
     <style dangerouslySetInnerHTML={{ __html: styles }} />




      <header className="s6mb8jqr2exq">
        <div className="bek3ssh9f48z">
          <div className="ivjehnm42mv2">
            <div className="sx90k69je8z1">
              <a href={normalizeUrl(urlSite)}>
                <img src={getMediaUrl(data.logo)} alt={getMediaAlt(data.logo, siteName)} className="hm7xe0jpisck"/>
              </a>
            </div>
            <nav className={`vcfjb2dsgekn ${isMobileMenuOpen ? 'u6b2elpl28w4' : ''}`}>
              <button
                  type="button"
                  className="l8pkqhrrlnnn"
                  aria-label="Close menu"
                  onClick={() => setIsMobileMenuOpen(false)}
              >
                <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <ul className="db9f9vn57di1">
                {data.header_menu && data.header_menu.length > 0 ? (
                    data.header_menu.map((item, index) => (
                        <li key={item.id || index} className="wt78kpyrjhlg">
                          <a
                              href={item.link && item.link.trim() ? item.link : redirectLink}
                              className="o5sw273gx6ts"
                          >
                            {item.label}
                            {item.submenu && item.submenu.length > 0 && (
                                <span className="z61vt6kplzht">▼</span>
                            )}
                          </a>
                          {item.submenu && item.submenu.length > 0 && (
                              <div className="e785tfcxd9e2">
                                {item.submenu.map((subitem, subindex) => (
                                    <a
                                        key={subitem.id || subindex}
                                        href={subitem.link && subitem.link.trim() ? subitem.link : redirectLink}
                                    >
                                      {subitem.label}
                                    </a>
                                ))}
                              </div>
                          )}
                        </li>
                    ))
                ) : (
                    <>
                      <li><a href="#home" className="o5sw273gx6ts">Home</a></li>
                      <li><a href="#slots" className="o5sw273gx6ts">Slots</a></li>
                      <li><a href="#bonuses" className="o5sw273gx6ts">Bonuses</a></li>
                    </>
                )}
              </ul>
            </nav>
            <div className="mx6rfmgn5qng">
              {loginText && (
                  <button
                      className="u9v05zkhoy9c y2krqyij3ljf"
                      onClick={() => {
                        const link = redirectLink ? redirectLink : '/';
                        window.location.href = link;
                      }}
                  >
                    {loginText}
                  </button>
              )}

              {registerText && (
                  <button
                      className="u9v05zkhoy9c kla883dzym7j"
                      onClick={() => {
                        const link = redirectLink ? redirectLink : '/';
                        window.location.href = link;
                      }}
                  >
                    {registerText}
                  </button>
              )}
            </div>
            <button
                type="button"
                className="f48ywad1a1zp"
                aria-label="Open menu"
                aria-expanded={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(true)}
            >
              <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {showBreadcrumbs && (
          <section className="f0oj1ma398dk" aria-label="Breadcrumb">
            <div className="bek3ssh9f48z">
              <nav className="n2eo4p0oat20">
                <a href="/">{homeBreadcrumbName}</a>
                <span className="msj9m0xwvd2d">{'\u00bb'}</span>
                <span className="u3qy50jldgli">{currentPageTitle}</span>
              </nav>
            </div>
          </section>
      )}

      {/* Hero Banner */}
      <section
          id="home"
          className="yp0fblpmfvhk"
          style={{
            backgroundImage: backgroundImage
                ? `url(${backgroundImage})`
                : `linear-gradient(135deg, var(--secondary) 0%, var(--background) 100%)`,
          }}
      >
        <div className="hj5otlwsezgs"></div>
        <div className="qwmu71vszuwb"></div>
        <div className="idqu1so85bmd"></div>
        <div className="bek3ssh9f48z">
          <div className="tuubdddne94y">
            {heroBadge && <span className="g4aw0t2mq0kc">{heroBadge}</span>}
            <div className="ymkbbb1q39al">
              <h1 className="cad3f3zpmizn">
                <span className="rx7v5kw9g4qz">{heroTitle}</span>
              </h1>
              <p className="tcbj12vobfp9">{heroSubtitle}</p>
              <p className="iicbr56eroku">
                {data.tagline || 'Start your winning journey today with the best welcome offer in online gaming!'}
              </p>
            </div>
            <button
                className="u9v05zkhoy9c kla883dzym7j kl3ft5s9e9sp gwyvqcvuehsf c5ypb7vmm7s3"
                onClick={() => {
                  const link = redirectLink ? redirectLink : '/';
                  window.location.href = link;
                }}
            >
              {ctaText}
            </button>
          </div>
        </div>
      </section>



      {/* Custom Content Section */}
      {processedContent && (
          <section className="o3bze0t1x5so">
            <div className="bek3ssh9f48z">
              <div className="nhvti4bbixt4" dangerouslySetInnerHTML={{ __html: processedContent }} />
            </div>
          </section>
      )}


      {/* FAQ */}
      {faqs.length > 0 && (
          <section id="faq" className="d0po1qqernwd">
            <div className="bek3ssh9f48z">
              <div className="nhvti4bbixt4">
                <h2 className="w6vp28aek6sp">{faqTitle}</h2>
                <div className="ngwc6z4y74yn">
                  {faqs.map((item, index) => {
                    const [isOpen, setIsOpen] = useState(false);
                    const toggleAnswer = () => {
                      setIsOpen(!isOpen);
                    };

                    return (
                        <div key={item.id || index} className="dh09vyqm4nip">
                          <div className="zp5mbz1cx05j" onClick={toggleAnswer}>
                            {item.question}
                            <span className={`u588li3ej2gn ${isOpen ? 'u6b2elpl28w4' : ''}`}>
                    {isOpen ? (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="f4ap40e5mmq9 w0hvyh65b2qq m5svs1x85moh b4veewbwxhin unle8dsfqwqg bi2uyb0bav0j cr71w1irpgq0"
                        >
                          <path d="m6 9 6 6 6-6"></path>
                        </svg>
                    ) : (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="f4ap40e5mmq9 w0hvyh65b2qq m5svs1x85moh b4veewbwxhin unle8dsfqwqg bi2uyb0bav0j cr71w1irpgq0"
                        >
                          <path d="m6 9 6 6 6-6"></path>
                        </svg>
                    )}
                  </span>
                          </div>
                          <div className={`urbl0iq6ntsc ${isOpen ? 'u6b2elpl28w4' : ''}`}>{item.answer}</div>
                        </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
      )}

      {/* Footer */}
      <footer className="ohfsxy9ff68b">
        <div className="bek3ssh9f48z">
          <div className="fyk2si52m9oz">
            <div className="lwkqttbtazfj">
              <div className="sx90k69je8z1">
                <a href={normalizeUrl(urlSite)}>
                  <img src={getMediaUrl(data.logo)} alt={getMediaAlt(data.logo, siteName)} className="hm7xe0jpisck"/>
                </a>
              </div>

              <div className="hqnl8yajanoi">
                {footerImages.length > 0 ? (
                    footerImages.map((item, index) => (
                        <a
                            key={item.id || index}
                            href={item.link || '#'}
                            className="a8udob1mvfvs"
                            target="_blank"
                            rel="nofollow"
                        >
                          <img
                              src={item.imageUrl}
                              alt={item.imageAlt}
                              className="mhnezltgu0oh"
                          />
                        </a>
                    ))
                ) : (
                    <>
                      <div className="cwgbd9r9ogk4">
                        <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        <span>FairPlay</span>
                      </div>
                      <div className="mul5esvcokpi">18+</div>
                    </>
                )}
              </div>

              <div className="w605w7v00bof">
                {data.footer_menu && data.footer_menu.length > 0 && (
                    data.footer_menu.map((item, index) => (
                        <div key={item.id || index} className="c5n5cl6u4hfj">
                          <a
                              href={item.link && item.link.trim() ? item.link : redirectLink}
                              className="wgsijiehndgx"
                          >
                            {item.label}
                          </a>
                          {item.submenu && item.submenu.length > 0 && (
                              <div className="jew6x6raomri">
                                {item.submenu.map((subitem, subindex) => (
                                    <a
                                        key={subitem.id || subindex}
                                        href={subitem.link && subitem.link.trim() ? subitem.link : redirectLink}
                                    >
                                      {subitem.label}
                                    </a>
                                ))}
                              </div>
                          )}
                        </div>
                    ))
                )}
              </div>
            </div>

            <div className="wl6g524epvc6">
              <p className="mejkjy9uvkhh">
                {data.footer_text ||
                    `© ${year}. All rights reserved. ${siteName} Casino.`}
              </p>
            </div>
          </div>
        </div>
      </footer>

      <div className={`z0zy028iu9du ${showPopup ? '' : 'qbu7ge39a882'}`}>
        <div className="bek3ssh9f48z">
          <div className="bql0agln3eif">
            {getMediaUrl(data.popup_logo) && (
                <div className="sx90k69je8z1">
                  <img
                      src={getMediaUrl(data.popup_logo)}
                      alt={getMediaAlt(data.popup_logo, 'Logo')}
                      className="hm7xe0jpisck"
                  />
                </div>
            )}
            <div className="btnoprty4u0k">{popupText}</div>

            <div className="n10ymk424hks">
              <button
                  className="u9v05zkhoy9c kla883dzym7j c5ypb7vmm7s3"
                  onClick={() => {
                    const link = redirectLink ? redirectLink : '/';
                    window.location.href = link;
                  }}
              >
                {getBonusBtn}
              </button>
              <button
                  className="gkagqssln8nr"
                  onClick={() => {
                    setShowPopup(false)
                    setIsPopupDismissed(true)
                  }}
              >
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
   </>
  )
}

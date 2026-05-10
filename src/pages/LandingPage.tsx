import { Fragment, useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { TypingHeadline } from '../components/landing/TypingHeadline'
import { HeroInsightFeed, type HeroInsightItem } from '../components/landing/HeroInsightFeed'
import { LandingHeroFrameSequence } from '../components/landing/LandingHeroFrameSequence'
import { JaxScrollSequence } from '../components/landing/JaxScrollSequence'
import { PeopleCornerChip } from '../components/people'
import { BlogSection } from '../components/blog/BlogSection'
import { HomePartners } from '../components/landing/HomePartners'
import { ProductsTabVisual } from '../components/products/ProductsTabVisual'
import { PRODUCT_LAYER_COPY, PRODUCT_LAYER_ORDER } from '../data/productLayers'
import '../styles/fldt-sections.css'

const components = [
  'Platforms',
  'Tools',
  'Interfaces',
  'Communities',
  'Digital Twins',
  'Data Infrastructure',
]

const productTracks = [
  {
    label: 'Infrastructure',
    items: [
      'Urban Shade Analysis',
      'Heat Island Analysis',
      'Flood Risk Analysis',
      'Tree Life Cycle Generation',
      '3D City Modeling',
    ],
  },
  {
    label: 'Urban Experience',
    items: [
      'Desktop Online',
      'Mobile / AR',
      'Hazard Risk Viewer',
      'Transportation Planning',
      'Storm Surge Impact Tool',
    ],
  },
  {
    label: 'Programs',
    items: [
      'University Research',
      'Professional Training',
      'Decision Maker Institute',
      'Community Resilience Workshops',
    ],
  },
]

const kpis = [
  'Faculty usability',
  'Student usability',
  'Publications',
  'Web traffic',
  'Subscriptions',
  'Communities assisted',
  'Program adoption',
  'Grants community work',
]

const citySnapshots = [
  { name: 'Miami', risk: 'High', surge: 'Moderate', homes: 650, value: '$225M' },
  { name: 'Jacksonville', risk: 'High', surge: 'High', homes: 510, value: '$198M' },
  { name: 'Tampa', risk: 'Moderate', surge: 'High', homes: 440, value: '$172M' },
  { name: 'Orlando', risk: 'Moderate', surge: 'Low', homes: 390, value: '$146M' },
  { name: 'Tallahassee', risk: 'Low', surge: 'Moderate', homes: 280, value: '$96M' },
]

const HEADLINE_CITIES = ['Tampa', 'Miami', 'Jacksonville', 'Orlando', 'Tallahassee']

const HERO_INSIGHT_FEED: readonly HeroInsightItem[] = [
  {
    tag: 'Pattern',
    title: 'Coastal exposure stacking',
    subtitle: 'Surge layers, parcels, and population signals in one resilience index.',
    to: '/blogs',
  },
  {
    tag: 'Brief',
    title: 'Heat island + canopy gaps',
    subtitle: 'Where shade deficits overlap outage risk under extreme heat.',
    to: '/blogs',
  },
  {
    tag: 'Field note',
    title: 'Jacksonville workshop recap',
    subtitle: 'Stakeholder priorities for surge messaging and equity.',
    to: '/blogs',
  },
  {
    tag: 'Pattern',
    title: 'Mobility stress tests',
    subtitle: 'Evacuation clearance scenarios under congestion and closures.',
    to: '/blogs',
  },
  {
    tag: 'Brief',
    title: 'Twin QA checkpoints',
    subtitle: 'Versioning meshes, geodata, and scenarios for audit-ready twins.',
    to: '/blogs',
  },
  {
    tag: 'Pattern',
    title: 'Community vulnerability lenses',
    subtitle: 'Socioeconomic context fused with hazard footprints statewide.',
    to: '/blogs',
  },
]

const CITY_INDEX_MAP: Record<string, number> = {}
citySnapshots.forEach((c, i) => {
  CITY_INDEX_MAP[c.name] = i
})

export default function LandingPage() {
  const [activeCityIndex, setActiveCityIndex] = useState(CITY_INDEX_MAP[HEADLINE_CITIES[0]])

  const handlePhraseChange = useCallback((phraseIdx: number) => {
    const cityName = HEADLINE_CITIES[phraseIdx % HEADLINE_CITIES.length]
    const snapshotIdx = CITY_INDEX_MAP[cityName]
    if (snapshotIdx !== undefined) {
      setActiveCityIndex(snapshotIdx)
    }
  }, [])

  const cardCity = citySnapshots[activeCityIndex]

  return (
    <div className="landing-page">
      <main>
        <section className="landing-hero">
          <div className="hero-backdrop-layer">
            <LandingHeroFrameSequence />
            <div className="hero-backdrop-overlay" aria-hidden="true"></div>
          </div>
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="hero-copy__intro">
                <p className="eyebrow hero-copy__eyebrow">Resilient Florida Initiative</p>
                <h1>
                  <TypingHeadline
                    staticText="Resilience insights for "
                    phrases={HEADLINE_CITIES}
                    className="typing-headline"
                    typingSpeed={76}
                    deletingSpeed={52}
                    pauseMs={2800}
                    onPhraseChange={handlePhraseChange}
                  />
                </h1>
                <p className="hero-copy__micro">
                  Blog posts, updates, and stories—surfaced as we publish new analysis and tooling.
                </p>
              </div>
              <div className="hero-copy__feed-wrap">
                <HeroInsightFeed items={HERO_INSIGHT_FEED} />
              </div>
              <div className="hero-actions">
                <a className="btn primary" href="#login">
                  Book a Demo
                </a>
                <Link className="btn" to="/products">
                  Explore Products
                </Link>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-card-pivot">
                <div className="hero-card">
                  <div className="hero-card__sheen" aria-hidden />
                  <div className="hero-card__inner">
                    <div className="hero-card__content" key={cardCity.name}>
                      <div className="card-title">Neighborhood • {cardCity.name}</div>
                      <div className="hero-card__rows">
                        <div className="card-row">
                          <span>People &amp; Vulnerabilities</span>
                          <span className="tag warning">{cardCity.risk}</span>
                        </div>
                        <div className="card-row">
                          <span>Storm Surge Risk</span>
                          <span className="tag success">{cardCity.surge}</span>
                        </div>
                        <div className="card-row">
                          <span>Homes at Risk</span>
                          <span className="hero-card__value">{cardCity.homes}</span>
                        </div>
                        <div className="card-row">
                          <span>Property Value Exposed</span>
                          <span className="hero-card__value">{cardCity.value}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <PeopleCornerChip className="people-corner-chip--landing-hero" />
            </div>
          </div>
        </section>

        <JaxScrollSequence />

        <section className="landing-section alt home-communities" id="communities">
          <div className="container home-communities__grid">
            <div>
              <h2>Communities</h2>
              <p>
                FLDT is co-designed with Floridians—bridging research, agencies, neighborhoods, and
                industry so insights translate into decisions people trust.
              </p>
            </div>
            <div>
              <p>
                We partner with local stakeholders to align priorities, data, and tools—from hazard
                mitigation to planning workshops—so digital twins serve real places, not just models.
              </p>
              <p style={{ marginTop: 12, marginBottom: 0 }}>
                <a className="btn primary" href="#partners" style={{ display: 'inline-flex' }}>
                  See partners
                </a>
              </p>
            </div>
          </div>
        </section>

        <section className="landing-section alt product-layers-strip" id="product-layers">
          <div className="container">
            <div className="section-heading">
              <h2>Platforms + Tools + Interfaces</h2>
              <p>
                Three complementary layers—the same model used across FLDT—to move from shared
                foundations to focused tools and the experiences that put them to work.
              </p>
            </div>
            <div className="product-layers-strip__row">
              {PRODUCT_LAYER_ORDER.map((layer, i) => (
                <Fragment key={layer}>
                  <article className="product-layers-strip__cell">
                    <div className="product-layers-strip__art">
                      <ProductsTabVisual tab={layer} />
                    </div>
                    <h3>{PRODUCT_LAYER_COPY[layer].headline}</h3>
                    <div className="product-layers-strip__body">{PRODUCT_LAYER_COPY[layer].body}</div>
                  </article>
                  {i < PRODUCT_LAYER_ORDER.length - 1 ? (
                    <span className="product-layers-strip__plus" aria-hidden="true">
                      +
                    </span>
                  ) : null}
                </Fragment>
              ))}
            </div>
            <div style={{ marginTop: 28 }}>
              <Link className="btn primary" to="/products">
                Explore the product framework
              </Link>
            </div>
          </div>
        </section>

        <section className="landing-section" id="resources">
          <div className="container">
            <div className="section-heading">
              <h2>Resources</h2>
              <p>Stories, updates, and program materials from the FLDT initiative.</p>
            </div>
            <div className="home-resources__grid">
              <Link to="/blogs" className="home-resource-card">
                <span className="tag">Library</span>
                <h3>Blog &amp; insights</h3>
                <p>Articles, research highlights, and project updates from the team.</p>
              </Link>
              <a className="home-resource-card" href="#measures">
                <span className="tag">Program</span>
                <h3>Measures &amp; KPIs</h3>
                <p>How we track progress across adoption, research, and community impact.</p>
              </a>
              <Link to="/products" className="home-resource-card">
                <span className="tag">Product</span>
                <h3>Platforms, tools &amp; interfaces</h3>
                <p>Explore how FLDT packages capabilities for different delivery modes.</p>
              </Link>
            </div>
          </div>
        </section>

        <section className="landing-section alt" id="components">
          <div className="container">
            <div className="section-heading">
              <h2>Components</h2>
              <p>Reusable building blocks for scalable, impactful digital twins.</p>
            </div>
            <div className="pill-grid">
              {components.map((item) => (
                <span className="pill" key={item}>
                  {item}
                </span>
              ))}
            </div>
            <div className="section-grid three">
              {productTracks.map((track) => (
                <div className="section-card" key={track.label}>
                  <h3>{track.label}</h3>
                  <ul>
                    {track.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 22 }}>
              <Link className="btn primary" to="/products">
                View product framework
              </Link>
            </div>
          </div>
        </section>

        <section className="landing-section" id="measures">
          <div className="container">
            <div className="section-heading">
              <h2>Measures / KPIs</h2>
              <p>How FLDT success is measured across research, adoption, and delivery.</p>
            </div>
            <div className="pill-grid">
              {kpis.map((item) => (
                <span className="pill muted" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <HomePartners />

        <BlogSection />
      </main>
    </div>
  )
}

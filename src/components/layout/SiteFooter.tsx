import { Link } from 'react-router-dom'
import { FooterAnimatic } from './FooterAnimatic'

export function SiteFooter() {
  return (
    <footer className="site-shell-footer">
      <FooterAnimatic />

      <div className="site-shell-footer__hero">
        <div className="container site-shell-footer__hero-inner">
          <p className="site-shell-footer__kicker">For further information and enquiries</p>
          <a href="#subscribe" className="site-shell-footer__subscribe">
            Subscribe
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>

      <div className="container site-shell-footer__grid">
        <div className="site-shell-footer__col site-shell-footer__brand">
          <div className="site-shell-footer__brand-row">
            <img src="/images/splash-logo-image.png" alt="" width={26} height={26} />
            <span>Florida Digital Twin</span>
          </div>
          <p>
            Geospatial digital twin research and tools for understanding complex social, urban,
            and environmental systems across Florida.
          </p>
        </div>

        <div className="site-shell-footer__col">
          <h3 className="site-shell-footer__heading">Explore</h3>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/products">Products</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/blogs">Blog</Link>
            </li>
            <li>
              <Link to="/people">People</Link>
            </li>
          </ul>
        </div>

        <div className="site-shell-footer__col">
          <h3 className="site-shell-footer__heading">Resources</h3>
          <ul>
            <li>
              <Link to="/blogs">Blog &amp; updates</Link>
            </li>
            <li>
              <a href="/#resources">Publications &amp; docs</a>
            </li>
            <li>
              <a href="/#partners">Partners</a>
            </li>
            <li>
              <a href="/cms">Admin (CMS)</a>
            </li>
          </ul>
        </div>

        <div className="site-shell-footer__col">
          <h3 className="site-shell-footer__heading">Contact</h3>
          <p className="site-shell-footer__muted">
            University of Florida — Florida Digital Twin program
          </p>
          <a className="site-shell-footer__cta" href="mailto:info@example.com">
            Get in touch
          </a>
        </div>
      </div>

      <div className="site-shell-footer__bottom">
        <div className="container site-shell-footer__bottom-inner">
          <span>© {new Date().getFullYear()} University of Florida</span>
          <span className="site-shell-footer__legal">
            <a href="#privacy">Privacy</a>
            <span aria-hidden>·</span>
            <a href="#terms">Terms of use</a>
          </span>
        </div>
      </div>

      <div className="site-shell-footer__mega-word" aria-hidden>
        FLDT
      </div>
    </footer>
  )
}

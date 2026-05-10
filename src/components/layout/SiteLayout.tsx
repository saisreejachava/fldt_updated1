import { Outlet } from 'react-router-dom'
import { SiteNavbar } from './SiteNavbar'
import { SiteFooter } from './SiteFooter'

export default function SiteLayout() {
  return (
    <div className="site-shell">
      <SiteNavbar />
      <main className="site-shell__main">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}

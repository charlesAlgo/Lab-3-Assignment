/**
 * Navbar.jsx
 * Top navigation bar shown on every page. Contains the custom logo, links to
 * the pages and the account area. On small screens the links collapse behind
 * a menu button.
 *
 * Account area (from AuthContext):
 *   visitor        -> Sign In, Sign Up
 *   signed in      -> "Hi, <name>" (with an Admin badge for the admin), Sign Out
 *   admin          -> also a "Messages" link to manage contact-form messages
 */
import { useState } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import Logo from './Logo'
import { personalInfo } from '../data/portfolioData'
import { useAuth } from '../context/authContext'
import './Navbar.css'

// Route path + visible label for each page, in display order
const navigationLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About Me' },
  { path: '/projects', label: 'Projects' },
  { path: '/education', label: 'Education' },
  { path: '/services', label: 'Services' },
  { path: '/contact', label: 'Contact' },
]

function Navbar() {
  // Controls whether the mobile menu is expanded
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, isAdmin, signout } = useAuth()
  const navigate = useNavigate()

  const closeMenu = () => setIsMenuOpen(false)

  const handleSignout = async () => {
    closeMenu()
    await signout()
    navigate('/')
  }

  const firstName = user?.name?.split(' ')[0]

  return (
    <header className="navbar">
      <nav className="navbar-inner container" aria-label="Main navigation">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <Logo />
          <span className="navbar-brand-name">{personalInfo.legalName}</span>
        </Link>

        <button
          type="button"
          className="navbar-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          aria-controls="navbar-links"
          onClick={() => setIsMenuOpen((wasOpen) => !wasOpen)}
        >
          <span className="navbar-toggle-bar" />
          <span className="navbar-toggle-bar" />
          <span className="navbar-toggle-bar" />
        </button>

        <ul id="navbar-links" className={`navbar-links ${isMenuOpen ? 'is-open' : ''}`}>
          {navigationLinks.map((navItem) => (
            <li key={navItem.path}>
              {/* "end" stops "/" from being marked active on every route */}
              <NavLink to={navItem.path} end={navItem.path === '/'} onClick={closeMenu}>
                {navItem.label}
              </NavLink>
            </li>
          ))}
          {isAdmin && (
            <li>
              <NavLink to="/messages" onClick={closeMenu}>
                Messages
              </NavLink>
            </li>
          )}

          <li className="navbar-account">
            {user ? (
              <>
                <span className="navbar-user" title={user.email}>
                  Hi, {firstName}
                  {isAdmin && <span className="navbar-role">Admin</span>}
                </span>
                <button type="button" className="navbar-signout" onClick={handleSignout}>
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <NavLink to="/signin" onClick={closeMenu}>
                  Sign In
                </NavLink>
                <NavLink to="/signup" className="navbar-signup" onClick={closeMenu}>
                  Sign Up
                </NavLink>
              </>
            )}
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar

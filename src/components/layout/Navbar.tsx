import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useUserStore } from '@/stores/useUserStore'

const navLinks = [
  { path: '/', label: '首页' },
  { path: '/generate', label: '创作工作台' },
  { path: '/profile', label: '个人中心' },
]

export default function Navbar() {
  const location = useLocation()
  const { user } = useUserStore()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 32px',
        background: 'rgba(10,10,26,0.85)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <Link
        to="/"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontSize: '20px',
          fontWeight: 700,
          cursor: 'pointer',
          textDecoration: 'none',
          color: 'var(--text-primary)',
        }}
      >
        <div
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            background: 'var(--gradient-3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '18px',
          }}
        >
          ✦
        </div>
        <span>即梦AI</span>
      </Link>

      <div
        className="hidden md:flex"
        style={{ display: 'none', gap: '8px' }}
      >
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className="nav-link"
            style={{
              padding: '8px 18px',
              borderRadius: '20px',
              fontSize: '14px',
              fontWeight: 500,
              color: location.pathname === link.path ? 'var(--text-primary)' : 'var(--text-secondary)',
              cursor: 'pointer',
              transition: 'all 0.3s',
              border: 'none',
              background: location.pathname === link.path ? 'var(--primary)' : 'none',
              textDecoration: 'none',
            }}
            onMouseEnter={(e) => {
              if (location.pathname !== link.path) {
                e.currentTarget.style.color = 'var(--text-primary)'
                e.currentTarget.style.background = 'rgba(108,92,231,0.1)'
              }
            }}
            onMouseLeave={(e) => {
              if (location.pathname !== link.path) {
                e.currentTarget.style.color = 'var(--text-secondary)'
                e.currentTarget.style.background = 'none'
              }
            }}
          >
            {link.label}
          </Link>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <Link
          to="/generate"
          className="hidden md:inline-flex"
          style={{
            padding: '8px 20px',
            borderRadius: '20px',
            fontSize: '14px',
            fontWeight: 600,
            background: 'var(--gradient-1)',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 2px 10px rgba(108,92,231,0.3)',
            textDecoration: 'none',
            transition: 'all 0.3s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-1px)'
            e.currentTarget.style.boxShadow = 'var(--shadow-lg)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 2px 10px rgba(108,92,231,0.3)'
          }}
        >
          ✦ 开始创作
        </Link>

        <Link to="/profile" style={{ textDecoration: 'none' }}>
          {user?.avatar && user.avatar !== 'U' ? (
            <img
              src={user.avatar}
              alt={user.username}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                objectFit: 'cover',
                cursor: 'pointer',
              }}
            />
          ) : (
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'var(--gradient-2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
                color: 'white',
              }}
            >
              U
            </div>
          )}
        </Link>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '36px',
            height: '36px',
            borderRadius: '8px',
            color: 'var(--text-secondary)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <div
          className="md:hidden"
          style={{
            position: 'absolute',
            top: '64px',
            left: '16px',
            right: '16px',
            borderRadius: '12px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            boxShadow: 'var(--shadow-lg)',
            padding: '8px',
            zIndex: 1000,
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'block',
                padding: '12px 16px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: 500,
                color: location.pathname === link.path ? 'white' : 'var(--text-secondary)',
                background: location.pathname === link.path ? 'var(--primary)' : 'transparent',
                textDecoration: 'none',
                transition: 'all 0.2s',
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/generate"
            onClick={() => setMenuOpen(false)}
            style={{
              display: 'block',
              marginTop: '8px',
              padding: '12px 16px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: 600,
              color: 'white',
              background: 'var(--gradient-1)',
              textAlign: 'center',
              textDecoration: 'none',
            }}
          >
            ✦ 开始创作
          </Link>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          nav > div:nth-child(2) {
            display: flex !important;
          }
          nav > div:nth-child(3) > a:first-child {
            display: inline-flex !important;
          }
          nav > div:nth-child(3) > button:last-child {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  )
}

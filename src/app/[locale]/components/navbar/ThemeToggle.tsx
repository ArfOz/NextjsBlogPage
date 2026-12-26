'use client'
import React from 'react'
import { FaSun, FaMoon } from 'react-icons/fa'

const STORAGE_KEY = 'theme'

export default function ThemeToggle() {
    const [isDark, setIsDark] = React.useState(true)
    const [mounted, setMounted] = React.useState(false)

    React.useEffect(() => {
        setMounted(true)
        const root = document.documentElement
        setIsDark(root.classList.contains('dark'))
        const observer = new MutationObserver(() => {
            setIsDark(root.classList.contains('dark'))
        })
        observer.observe(root, {
            attributes: true,
            attributeFilter: ['class'],
        })
        return () => observer.disconnect()
    }, [])

    const toggleTheme = () => {
        const root = document.documentElement
        const nextDark = !root.classList.contains('dark')

        root.classList.toggle('dark', nextDark)
        root.style.colorScheme = nextDark ? 'dark' : 'light'
        try {
            localStorage.setItem(STORAGE_KEY, nextDark ? 'dark' : 'light')
        } catch {
            // localStorage may be unavailable (private mode, blocked storage)
        }
        setIsDark(nextDark)
    }

    // Prevent hydration mismatch by not rendering until mounted
    if (!mounted) {
        return (
            <button aria-label="Toggle theme">
                <div style={{ width: 22, height: 22 }} />
            </button>
        )
    }

    return (
        <button
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
            {isDark ? (
                <FaSun size={22} color="#FFD700" />
            ) : (
                <FaMoon size={22} color="#333" />
            )}
        </button>
    )
}

import './styles/globals.css'
import { notFound } from 'next/navigation'
import { Locale, hasLocale, NextIntlClientProvider } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { routing } from '../../i18n/routing'
import { Footer, Navbar } from './components'

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata(
    props: Omit<LayoutProps<'/[locale]'>, 'children'>,
) {
    const { locale } = await props.params

    const t = await getTranslations({
        locale: locale as Locale,
    })

    return t
}

// Applied before paint: dark mode is the default unless the visitor explicitly
// chose light mode (stored in localStorage by the ThemeToggle).
const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');var dark=t?t==='dark':true;var el=document.documentElement;el.classList.toggle('dark',dark);el.style.colorScheme=dark?'dark':'light';}catch(e){document.documentElement.classList.add('dark');}})();`

export default async function LocaleLayout({
    children,
    params,
}: LayoutProps<'/[locale]'>) {
    // Ensure that the incoming `locale` is valid
    const { locale } = await params
    if (!hasLocale(routing.locales, locale)) {
        notFound()
    }

    // Enable static rendering
    setRequestLocale(locale)

    return (
        <html className="h-full" lang={locale} suppressHydrationWarning>
            <body className="w-full h-full overflow-x-hidden">
                <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
                <NextIntlClientProvider>
                    <Navbar lang={locale} />
                    {children}
                    <Footer lang={locale} />
                </NextIntlClientProvider>
            </body>
        </html>
    )
}

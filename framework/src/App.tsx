import { useEffect, useState } from 'react'
import './App.css'
import { AuthForm } from './components/AuthForm/AuthForm'
import { PhoneDial } from './components/PhoneDial/PhoneDial'

export function App() {
    const [isPhonePage, setIsPhonePage] = useState(
        window.location.hash === '#phone',
    )

    useEffect(() => {
        const updatePage = () => setIsPhonePage(window.location.hash === '#phone')
        window.addEventListener('hashchange', updatePage)
        return () => window.removeEventListener('hashchange', updatePage)
    }, [])

    return (
        <div className="page">
            {!isPhonePage && (
                <header className="header">
                    <h4>САМЫЙ КРУТОЙ САЙТ ДЛЯ РЕГИСТРАЦИИ</h4>
                </header>
            )}

            <main className="main">
                {isPhonePage ? <PhoneDial /> : <AuthForm />}
            </main>

            <footer className="footer">
                {isPhonePage ? (
                    <a href="https://fun.mishasaidov.com/badux/">
                        Источник вдохновения: сайт Михаила Саидова fun.mishasaidov.com/badux
                    </a>
                ) : (
                    <a href="#phone">Форма регистрации для самых крутых</a>
                )}
            </footer>
        </div>
    )
}
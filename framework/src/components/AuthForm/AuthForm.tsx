import type { CSSProperties, FormEvent } from 'react'
import { useAuthStore } from '../../store/authScore.ts'
import { TextInput } from '../TextInput/TextInput'
import { useState } from 'react'

export function AuthForm() {
    const email = useAuthStore((state) => state.email)
    const password = useAuthStore((state) => state.password)
    const remember = useAuthStore((state) => state.remember)
    const message = useAuthStore((state) => state.message)
    const setEmail = useAuthStore((state) => state.setEmail)
    const setPassword = useAuthStore((state) => state.setPassword)
    const setRemember = useAuthStore((state) => state.setRemember)
    const setMessage = useAuthStore((state) => state.setMessage)

    const [showConfetti, setShowConfetti] = useState(false)

    const random = (min: number, max: number) =>
        Math.floor(Math.random() * (max - min + 1)) + min

    const confettiPieces = Array.from({ length: 18 }, () => ({
        left: `${random(8, 90)}%`,
        x: `${random(-140, 140)}px`,
        delay: `${random(0, 180)}ms`,
    }))

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        if (email === 'aaa@mail.ru' && password === 'aaabbb123') {
            if (remember) localStorage.setItem('savedEmail', email)
            else localStorage.removeItem('savedExmail')

            setMessage('Вход выполнен!!!')
            setShowConfetti(true)
            window.setTimeout(() => setShowConfetti(false), 2000)
        } else {
            setMessage('Неверная почта или пароль')
        }
    }

    return (
        <section className="card" aria-labelledby="login-title">
            {showConfetti && (
                <div className="confetti" aria-hidden="true">
                    {confettiPieces.map((piece, index) => (
                        <span
                            className="confetti-piece"
                            key={index}
                            style={
                                {
                                    left: piece.left,
                                    '--x': piece.x,
                                    animationDelay: piece.delay,
                                } as CSSProperties
                            }
                        />
                    ))}
                </div>
            )}

            <h1 id="login-title">Вход в аккаунт</h1>

            <div className="social-buttons">
                <button className="button button-social" type="button">
                    Войти через MAX
                </button>
                <button className="button button-social" type="button">
                    Войти через VK
                </button>
            </div>

            <p className="divider">или через почту</p>

            <form onSubmit={handleSubmit}>
                <TextInput
                    id="email"
                    label="Электронная почта"
                    type="email"
                    value={email}
                    onChange={setEmail}
                    placeholder="aaa@mail.ru"
                />

                <TextInput
                    id="password"
                    label="Пароль"
                    type="password"
                    value={password}
                    onChange={setPassword}
                    placeholder="aaabbb123"
                />

                <label className="remember">
                    <input
                        type="checkbox"
                        checked={remember}
                        onChange={(event) => setRemember(event.target.checked)}
                    />
                    <span>Сохранить сессию</span>
                </label>

                <button className="button button-login" type="submit">
                    Войти
                </button>

                <p className="message" role="status" aria-live="polite">
                    {message}
                </p>
            </form>
        </section>
    )
}

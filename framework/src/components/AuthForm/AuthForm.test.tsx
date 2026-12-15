import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AuthForm } from './AuthForm'
import { useAuthStore } from '../../store/authScore.ts'

afterEach(() => {
    cleanup()
    localStorage.clear()
    useAuthStore.setState({
        email: '',
        password: '',
        remember: false,
        message: '',
    })
})

describe('AuthForm', () => {
    it('показывает сообщение при неверных данных', async () => {
        const user = userEvent.setup()
        const view = render(<AuthForm />)

        await user.type(view.getByLabelText('Электронная почта'), 'wrong@mail.ru')
        await user.type(view.getByLabelText('Пароль'), 'wrong')
        await user.click(view.getByRole('button', { name: 'Войти' }))

        expect(view.getByRole('status').textContent).toBe('Неверная почта или пароль')
    })

    it('показывает успех при правильных данных', async () => {
        const user = userEvent.setup()
        const view = render(<AuthForm />)

        await user.type(view.getByLabelText('Электронная почта'), 'aaa@mail.ru')
        await user.type(view.getByLabelText('Пароль'), 'aaabbb123')
        await user.click(view.getByRole('button', { name: 'Войти' }))

        expect(view.getByRole('status').textContent).toBe('Вход выполнен!!!')
    })

    it('сохраняет почту, если отмечена галочка', async () => {
        const user = userEvent.setup()
        const view = render(<AuthForm />)

        await user.type(view.getByLabelText('Электронная почта'), 'aaa@mail.ru')
        await user.type(view.getByLabelText('Пароль'), 'aaabbb123')
        await user.click(view.getByRole('checkbox'))
        await user.click(view.getByRole('button', { name: 'Войти' }))

        expect(localStorage.getItem('savedEmail')).toBe('aaa@mail.ru')
    })
})
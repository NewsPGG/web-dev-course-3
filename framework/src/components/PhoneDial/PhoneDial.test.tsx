import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render } from '@testing-library/react'
import { PhoneDial } from './PhoneDial'

afterEach(() => {
    cleanup()
})

describe('PhoneDial', () => {
    it('показывает заголовок и инструкцию', () => {
        const view = render(<PhoneDial />)

        expect(view.getByText('Введите ваш номер телефона')).toBeTruthy()
        expect(view.getByText(/Чтобы набрать номер/)).toBeTruthy()
    })

    it('показывает пустой шаблон номера', () => {
        const view = render(<PhoneDial />)
        const input = view.container.querySelector('.phone-display') as HTMLInputElement

        expect(input.value).toBe('+_ (___) ___ ____')
    })

    it('изначально отключает кнопки сброса и подтверждения', () => {
        const view = render(<PhoneDial />)
        const resetButton = view.getByRole('button', { name: 'Сбросить' }) as HTMLButtonElement
        const confirmButton = view.getByRole('button', {
            name: 'Подтвердить',
        }) as HTMLButtonElement

        expect(resetButton.disabled).toBe(true)
        expect(confirmButton.disabled).toBe(true)
    })
})
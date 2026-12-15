import { describe, expect, it } from 'vitest'
import { formatPhone, isCompletePhone } from './phone-utils.js'

describe('formatPhone', () => {
  it('показывает пустой шаблон, если цифр нет', () => {
    expect(formatPhone('')).toBe('+_ (___) ___ ____')
  })

  it('подставляет одну цифру', () => {
    expect(formatPhone('1')).toBe('+1 (___) ___ ____')
  })

  it('подставляет несколько цифр', () => {
    expect(formatPhone('123')).toBe('+1 (23_) ___ ____')
  })

  it('форматирует полный номер', () => {
    expect(formatPhone('12345678901')).toBe('+1 (234) 567 8901')
  })

  it('не выводит цифры сверх шаблона', () => {
    expect(formatPhone('123456789012')).toBe('+1 (234) 567 8901')
  })
})

describe('isCompletePhone', () => {
  it('принимает номер из 11 цифр', () => {
    expect(isCompletePhone('12345678901')).toBe(true)
  })

  it('отклоняет номер короче 11 цифр', () => {
    expect(isCompletePhone('1234567890')).toBe(false)
  })

  it('отклоняет номер длиннее 11 цифр', () => {
    expect(isCompletePhone('123456789012')).toBe(false)
  })

  it('отклоняет номер с буквами', () => {
    expect(isCompletePhone('12345abc901')).toBe(false)
  })

  it('отклоняет пустую строку', () => {
    expect(isCompletePhone('')).toBe(false)
  })
})
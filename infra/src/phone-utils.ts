export function formatPhone(digits: string): string {
  let index = 0

  return '+_ (___) ___ ____'.replace(
      /_/g,
      () => digits[index++] ?? '_',
  )
}

export function isCompletePhone(digits: string): boolean {
  return /^\d{11}$/.test(digits)
}
import { useRef, useState } from 'react'
import digitsImage from '../../assets/digits.png'
import diskImage from '../../assets/disk_phone.png'
import stopperImage from '../../assets/stopper.png'
import './PhoneDial.css'

const digitAngles: Record<number, number> = {
    0: 59,
    1: 293,
    2: 267,
    3: 241,
    4: 215,
    5: 189,
    6: 163,
    7: 137,
    8: 112,
    9: 85,
}

const EXTRA_TURN = 30

export function PhoneDial() {
    const [number, setNumber] = useState('')
    const [rotation, setRotation] = useState(0)
    const [dragging, setDragging] = useState(false)

    const dialRef = useRef<HTMLDivElement>(null)
    const draggingRef = useRef(false)
    const lastAngleRef = useRef(0)
    const rotationRef = useRef(0)
    const selectedDigitRef = useRef<number | null>(null)
    const stopAngleRef = useRef(0)

    function getAngle(event: React.PointerEvent<HTMLDivElement>) {
        const rect = dialRef.current!.getBoundingClientRect()

        return (
            (Math.atan2(
                    event.clientY - rect.top - rect.height / 2,
                    event.clientX - rect.left - rect.width / 2,
                ) *
                180) /
            Math.PI
        )
    }

    function updateRotation(value: number) {
        rotationRef.current = value
        setRotation(value)
    }

    function finishDial(addDigit: boolean) {
        if (!draggingRef.current) return

        draggingRef.current = false
        setDragging(false)

        const digit = selectedDigitRef.current

        if (addDigit && digit !== null) {
            setNumber((current) =>
                current.length < 11 ? current + digit : current,
            )
        }

        updateRotation(0)
    }

    function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
        if (number.length >= 11 || event.button !== 0) return

        const rect = dialRef.current!.getBoundingClientRect()
        const x = event.clientX - rect.left - rect.width / 2
        const y = event.clientY - rect.top - rect.height / 2
        const radius = Math.hypot(x, y) / (rect.width / 2)

        if (radius < 0.55 || radius > 0.98) return

        const angle = (getAngle(event) + 360) % 360
        let closestDigit = 0
        let closestDistance = Infinity

        for (const [digitText, digitAngle] of Object.entries(digitAngles)) {
            const distance = Math.abs(((angle - digitAngle + 540) % 360) - 180)

            if (distance < closestDistance) {
                closestDistance = distance
                closestDigit = Number(digitText)
            }
        }

        selectedDigitRef.current = closestDigit
        stopAngleRef.current =
            ((360 - digitAngles[closestDigit]) % 360) + EXTRA_TURN

        draggingRef.current = true
        setDragging(true)
        lastAngleRef.current = angle
        updateRotation(0)

        event.currentTarget.setPointerCapture(event.pointerId)
        event.preventDefault()
    }

    function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
        if (!draggingRef.current) return

        const angle = (getAngle(event) + 360) % 360
        let change = angle - lastAngleRef.current

        if (change < -180) change += 360
        if (change > 180) change -= 360

        const nextRotation = Math.max(0, rotationRef.current + change)
        lastAngleRef.current = angle

        updateRotation(Math.min(nextRotation, stopAngleRef.current))

        if (nextRotation >= stopAngleRef.current) {
            finishDial(true)
        }
    }

    let digitIndex = 0
    const formattedNumber = '+_ (___) ___ ____'.replace(
        /_/g,
        () => number[digitIndex++] ?? '_',
    )

    return (
        <section className="phone-form" aria-labelledby="phone-title">
            <h1 className="phone-title" id="phone-title">
                Введите ваш номер телефона
            </h1>

            <label className="phone-label" htmlFor="phone-display">
                Набранный номер
            </label>

            <input
                id="phone-display"
                className="phone-display"
                type="text"
                readOnly
                value={formattedNumber}
            />

            <p className="dial-help">
                Чтобы набрать номер, вращайте диск мышью или касанием.
            </p>

            <div className="dial" ref={dialRef}>
                <img src={digitsImage} alt="" className="dial-digits" draggable="false" />
                <img
                    src={diskImage}
                    alt=""
                    className="dial-layer dial-wheel"
                    draggable="false"
                    style={{
                        transform: `rotate(${rotation}deg)`,
                        transition: dragging ? 'none' : 'transform 1000ms',
                    }}
                />
                <img src={stopperImage} alt="" className="dial-layer" draggable="false" />

                <div
                    className="dial-layer dial-handle"
                    role="application"
                    aria-label="Дисковый номеронабиратель"
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={() => finishDial(rotationRef.current >= stopAngleRef.current)}
                    onPointerCancel={() => finishDial(false)}
                />
            </div>

            <div className="form-actions">
                <button
                    type="button"
                    disabled={number.length === 0}
                    onClick={() => setNumber('')}
                >
                    Сбросить
                </button>
                <button
                    type="button"
                    disabled={number.length !== 11}
                    onClick={() => window.alert(`Ваш номер: ${formattedNumber}`)}
                >
                    Подтвердить
                </button>
            </div>

            <p className="phone-message">
                <i>Потом мы вам, конечно, отправим СМС.</i>
            </p>
        </section>
    )
}

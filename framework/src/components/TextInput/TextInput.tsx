type TextInputProps = {
    id: string
    label: string
    type: 'email' | 'password'
    value: string
    onChange: (value: string) => void
    placeholder?: string
}

export function TextInput({
      id,
      label,
      type,
      value,
      onChange,
      placeholder,
    }: TextInputProps) {
    return (
        <label className="field" htmlFor={id}>
            <span>{label}</span>
            <input
                id={id}
                name={id}
                type={type}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                required
            />
        </label>
    )
}

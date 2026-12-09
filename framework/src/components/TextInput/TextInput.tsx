type TextInputProps = {
    type: 'text' | 'password';
    onChange: (value: string) => void;
}
export const TextInput: React.FC<TextInputProps> = ({ type }) => {
    const handleInputChange = (e) => {
        onChange(e.target.value);
    }
    return <input type = {type} onChange={handleInputChange}></input>
}
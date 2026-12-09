import {TextInput} from "../TextInput/TextInput.tsx";
import {useState} from "react";

export const AuthForm: React.FC = () => {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    const onSubmitCLick = () => {
        console.log(email, passwords);
    }

    return <>
        <div>
            <label>
                Email
            </label>
            <TextInput type="password" onChange={setPassword} />
        </div>
        <div>
            <label>
                Password
            </label>
            <TextInput type="password" onChange={setPassword} />
        </div>
        <button onClick={onSubmitCLick}>Submit</button>
    </>
}
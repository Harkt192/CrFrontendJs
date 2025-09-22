import { useState } from "react";
import apiClient from "../services/httpClient.js"


function LoginContainer() {
    const [loginData, setLoginData] = useState("")
    const [passwordData, setPasswordData] = useState("")


    const MakeRequest = async () => {

    }

    const handleKeyPress = (
        event
    ) => {
        if (event.key === "Enter") {
            MakeRequest().then();
        }
    }

    return <>
        <div>
            <h1>Введите ваши данные</h1>
            <div className="loginBox">
                <input
                    id="loginInput"
                    type="text"
                    value={loginData}
                    onChange={
                    (
                        event
                    ) => setLoginData(event.target.value)
                }
                    onKeyPress={handleKeyPress}
                    placeholder="Введите логин/почту..."
                />
                <input
                    id="passwordInput"
                    type="text"
                    value={passwordData}
                    onChange={
                        (
                            event
                        ) => setPasswordData(event.target.value)
                    }
                    onKeyPress={handleKeyPress}
                    placeholder="Введите пароль..."
                />
            </div>
            <button
                className=""
                style={{marginTop: "1em"}}
                onClick={MakeRequest}
                disabled={!loginData.trim() || !passwordData.trim()}
            >Войти</button>
        </div>
    </>
}


export default LoginContainer;

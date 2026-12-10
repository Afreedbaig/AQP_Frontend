import { useEffect, useState } from "react";
import "./LoginSignup.css";
import { useAuth } from "../AuthContext";
import { useLocation, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import helper from "../helper";
import Baseurl from "../url";
function LoginSignup() {
    const location = useLocation();
    const [isSignup, setissignup] = useState(
        location.pathname == "/signup" ? true : false,
    );
    const navigate = useNavigate();
    const { login, user, isAdmin, Settoastmessage } = useAuth();
    if (user && user.username) {
        // navigate("/");
        // Settoastmessage("you are already logged in!");
        // console.log("hi");
    }
    const [inputdetails, setInputdetails] = useState({
        Username: "",
        Password: "",
        Email: "",
    });
    const Onsubmit = async () => {
        if (inputdetails.Password == "" && inputdetails.Email == "") {
            Settoastmessage("you cant leave any fields empty");
        }
        if (isSignup) {
            if (inputdetails.Username == "") {
                Settoastmessage("you cant leave any fields empty");
            }
            try {
                const res = await helper(
                    `${Baseurl}api/signup`,
                    {
                        method: "POST",
                        credentials: "include",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            Username: inputdetails.Username,
                            Email: inputdetails.Email,
                            Password: inputdetails.Password,
                        }),
                    },
                    Settoastmessage,
                );
                if (res.Errmessage) {
                    return setInputdetails({
                        Username: "",
                        Password: "",
                        Email: "",
                    });
                } else {
                    login(res.context);
                    navigate("/");
                }
            } catch (e) {}
        } else {
            try {
                const res = await fetch(`${Baseurl}api/login`, {
                    method: "POST",
                    credentials: "include",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        Email: inputdetails.Email,
                        Password: inputdetails.Password,
                    }),
                });
                const resdata = await res.json();
                if (resdata.Errmessage == undefined) {
                    const R = await res.json();
                    login(R);
                } else {
                    Settoastmessage(resdata.Errmessage);
                }
            } catch (e) {
                console.log(e);
            }
        }
    };
    async function handelGoogleLogin(credentialResponse) {
        const response = await fetch(`${Baseurl}api/login/google`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
                creds: credentialResponse.credential,
            }),
        });
        const context = await response.json();
        if (context.Errmessage) {
            Settoastmessage(context.Errmessage);
        } else {
            login(context);
        }
    }
    return (
        <div className="bgg">
            <div className="loginsingupMain">
                <div className="Loginn">
                    {isSignup ? <h2>Signup</h2> : <h2>Login</h2>}
                    {isSignup && (
                        <div className="inerlog">
                            <span>Username</span>
                            <input
                                type="text"
                                className="INN"
                                value={inputdetails.Username}
                                onChange={(e) =>
                                    setInputdetails((prev) => ({
                                        ...prev,
                                        Username: e.target.value,
                                    }))
                                }
                            />
                        </div>
                    )}
                    <div className="inerlog">
                        <span>Email</span>
                        <input
                            value={inputdetails.Email}
                            onChange={(e) => {
                                setInputdetails((prev) => ({
                                    ...prev,
                                    Email: e.target.value,
                                }));
                            }}
                            type="text"
                            className="INN"
                        />
                    </div>
                    <div className="inerlog">
                        <span>Password</span>
                        <input
                            type="password"
                            className="INN"
                            value={inputdetails.Password}
                            onChange={(e) =>
                                setInputdetails((prev) => ({
                                    ...prev,
                                    Password: e.target.value,
                                }))
                            }
                        />
                    </div>
                    <button className="libtn" onClick={Onsubmit}>
                        {isSignup ? "Singup" : "Login"}
                    </button>
                    <div className="googlee">
                        <GoogleLogin
                            size="medium"
                            onSuccess={(credentialResponse) => {
                                handelGoogleLogin(credentialResponse);
                            }}
                        />
                    </div>
                    <span>
                        {isSignup ? "Already have an account?" : "New here?"}
                        <span
                            style={{ color: "blue", cursor: "pointer" }}
                            onClick={(e) => {
                                if (e.target.innerText == "Login") {
                                    navigate("/login");
                                    setissignup(false);
                                } else {
                                    navigate("/signup");
                                    setissignup(true);
                                }
                            }}
                        >
                            {isSignup ? "Login" : "Sign up"}
                        </span>
                    </span>
                </div>
            </div>
        </div>
    );
}

export default LoginSignup;

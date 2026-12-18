import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import "./navbar.css";
import { useState } from "react";

function Navbar() {
    const navigate = useNavigate();
    const { user, logout, Settoastmessage } = useAuth();

    const [Showdrop, Setshowdrop] = useState(false);
    return (
        <>
            <div className="navmaindiv">
                <div
                    style={{ padding: "5px", cursor: "pointer" }}
                    className="navfirst"
                >
                    {/* <p className="cb">created by</p>
                        <h4 className="name"> Mogal Afreed Baig</h4> */}
                    <img
                        src="/logo.png"
                        alt=""
                        className="logoimg"
                        onClick={() => navigate("/")}
                    />
                </div>

                <div className="navmid">
                    <span className="Title">QuestionEra</span>
                </div>
                <div className="rightnav">
                    {user?.role == "Admin" && (
                        <span
                            onClick={() => {
                                navigate("/admin");
                                // Settoastmessage("Under construction...");
                            }}
                        >
                            Admin
                        </span>
                    )}
                    <span
                        onClick={() => {
                            // navigate("/leaderboard");
                            Settoastmessage("Under construction...");
                        }}
                    >
                        Leaderboard
                    </span>
                    <span onClick={() => navigate("/upload")}>upload</span>
                    {user && user.username ? (
                        <img
                            onClick={() => navigate("/me")}
                            src={user.picture ? user.picture : "/default.png"}
                            className="navimg"
                        ></img>
                    ) : (
                        <span onClick={() => navigate("/signup")}>
                            login/signup
                        </span>
                    )}
                    {user ? (
                        <img
                            onClick={() => Setshowdrop(!Showdrop)}
                            src={
                                user && user.picture
                                    ? user.picture
                                    : "/default.png"
                            }
                            className="mobnavimg"
                        ></img>
                    ) : (
                        <button onClick={() => navigate("/signup")} id="mobbb">
                            Login
                        </button>
                    )}
                    {Showdrop && (
                        <div className="abss">
                            {" "}
                            <span
                                onClick={() => {
                                    navigate("/me");
                                }}
                            >
                                dashboard
                            </span>
                            {user.role == "Admin" && (
                                <span
                                    onClick={() => {
                                        navigate("/admin");
                                        // Settoastmessage("Under construction...");
                                    }}
                                >
                                    Admin
                                </span>
                            )}
                            <span
                                onClick={() => {
                                    navigate("/upload");
                                    Setshowdrop(false);
                                }}
                            >
                                upload
                            </span>
                            {/* <span
                                onClick={() => {
                                    navigate("/leaderboard");
                                    Setshowdrop(false);
                                }}
                            >
                                leaderboard
                            </span> */}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

export default Navbar;

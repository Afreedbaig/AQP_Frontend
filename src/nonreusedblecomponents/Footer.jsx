import { useNavigate } from "react-router-dom";
import "./Footer.css";
function Footer() {
    const navigate = useNavigate();
    return (
        <div style={{ marginTop: "50px" }}>
            <div className="footermain">
                <div className="Footerleft">
                    <p className="Titlee">What is QuestionEra?</p>
                    <p className="textcon">
                        QuestionEra is one my first big projects whose objective
                        is to provide students a platform to share their
                        question papers with others.I have been through this
                        difficulty of not being able to get previous year
                        question papers to study for upcomming semester papers,
                        so I made this!!!
                    </p>
                </div>
                <div className="Footerright">
                    <div>
                        {" "}
                        <p style={{ fontWeight: "bold" }}>Social Media</p>
                        <div className="ConnectImages">
                            <img
                                onClick={() => {
                                    window.open(
                                        "https://www.linkedin.com/in/mogalafreedbaig/",
                                        "_blank",
                                    );
                                }}
                                src="/linkedin-app-icon.webp"
                                alt=""
                                style={{ width: "30px", height: "30px" }}
                            />
                            <img
                                onClick={() => {
                                    window.open(
                                        "https://leetcode.com/u/mafreedbaig",
                                        "_blank",
                                    );
                                }}
                                src="/Leetcode.png"
                                alt=""
                                style={{ width: "30px", height: "30px" }}
                            />
                            <img
                                onClick={() => {
                                    window.open(
                                        "https://www.instagram.com/pinkmen100",
                                        "_blank",
                                    );
                                }}
                                src="/Insta.jpeg"
                                alt=""
                                style={{ width: "30px", height: "30px" }}
                            />
                            <img src="" alt="" />
                        </div>
                    </div>
                    <div>
                        <span
                            className="Ppp"
                            style={{ marginRight: "10px" }}
                            onClick={() => navigate("/terms")}
                        >
                            {" "}
                            Terms of service
                        </span>
                        <span
                            className="Ppp"
                            onClick={() => navigate("/privacy")}
                        >
                            private policy
                        </span>
                    </div>
                    <p className="byme">by Mogal Afreed Baig</p>
                </div>
            </div>
        </div>
    );
}

export default Footer;

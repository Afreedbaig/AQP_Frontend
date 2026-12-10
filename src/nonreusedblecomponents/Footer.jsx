import { useNavigate } from "react-router-dom";
import "./Footer.css";
function Footer() {
    const navigate = useNavigate();
    return (
        <div className="footermain">
            <div>
                <span
                    className="Ppp"
                    style={{ marginRight: "10px" }}
                    onClick={() => navigate("/terms")}
                >
                    {" "}
                    Terms of service
                </span>
                <span className="Ppp" onClick={() => navigate("/privacy")}>
                    private policy
                </span>
            </div>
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
        </div>
    );
}

export default Footer;

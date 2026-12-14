import "./Dropdown.css";
import { useRef, useState, useEffect } from "react";

function Dropdown({ list, Onclick, value, placeholder, color, img }) {
    const [openDrop, setOpenDrop] = useState(false);
    const dropdownRef = useRef(null);
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setOpenDrop(false);
            }
        };

        document.addEventListener("pointerdown", handleClickOutside);

        return () => {
            document.removeEventListener("pointerdown", handleClickOutside);
        };
    }, []);
    // console.log(color);
    return (
        <div
            className={color ? "ddwrap " + color : "ddwrap"}
            onClick={() => {
                setOpenDrop(!openDrop);
            }}
            ref={dropdownRef}
        >
            <div style={{ display: "flex", alignItems: "center" }}>
                <img src={img} alt="no img" className="dropdownimgg" />
                <span>
                    {value != ""
                        ? value
                        : placeholder
                          ? placeholder
                          : "Click to open Dropdown"}
                </span>
            </div>
            <img
                src="/drop.svg"
                className={openDrop ? "dropimg open" : "dropimg"}
                alt=""
            />
            {openDrop && (
                <div className="ddDrop">
                    {list.length != 0 &&
                        list.map((k) => (
                            <button
                                key={k}
                                className="inputbtnn"
                                onClick={(e) => {
                                    setOpenDrop(false);
                                    Onclick(e);
                                }}
                            >
                                {k}
                            </button>
                        ))}
                    {list.length == 0 && (
                        <button onClick={() => setOpenDrop(false)}>
                            Please select the previous filter first
                        </button>
                    )}
                    {list.length != 0 && (
                        <p>
                            Anything missing?
                            <span
                                style={{
                                    color: "blue",
                                    textDecoration: "underline",
                                    cursor: "pointer",
                                }}
                            >
                                Mail us
                            </span>
                        </p>
                    )}
                </div>
            )}
        </div>
    );
}

export default Dropdown;

import { useRef, useState, useEffect } from "react";
import "./InputDropdownElement.css";
function InputDropdownElement({ value, change, list, Handeluniselect, clear }) {
    const [show, Setshow] = useState(false);
    const dropdownRef = useRef(null);
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                Setshow(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);
    const [showbutton, Setshowbutton] = useState(false);
    return (
        <div className="WRAP" ref={dropdownRef}>
            <img src="/university.png" alt="" className="uniicon" />
            <input
                type="text"
                className="inputdropinputt"
                value={value}
                onChange={change}
                onClick={() => {
                    Setshow(true);
                    Setshowbutton(true);
                }}
                onTouchStart={() => Setshow(true)}
            />
            {showbutton && value != "" && (
                <button onClick={clear} className="xbutton">
                    &times;
                </button>
            )}
            {list.length != 0 && show == true && (
                <div className="Drop">
                    {list.map((a) => {
                        if (a.startsWith(value.toLowerCase())) {
                            return (
                                <button
                                    key={a}
                                    className="inputbtn"
                                    onClick={(e) => {
                                        Handeluniselect(e);
                                        Setshowbutton(false);
                                        Setshow(false);
                                    }}
                                >
                                    {a}
                                </button>
                            );
                        }
                    })}
                    <button className="inputbtn Mailusbtn">
                        Don't see your University?{" "}
                        <span style={{ color: "blue" }}>Mail us </span>{" "}
                    </button>
                </div>
            )}
        </div>
    );
}

export default InputDropdownElement;

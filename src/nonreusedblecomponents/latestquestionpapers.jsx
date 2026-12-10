import { useEffect, useState } from "react";
import "./latestqps.css";
import Baseurl from "../url";

function LatestQps({ show }) {
    const [latestP, setLatestP] = useState([]);
    const fetchdbdata = async () => {
        const db = await fetch("http://localhost:3001/api/latestpapers", {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });
        if (db.ok) {
            const jsondb = await db.json();
            // console.log(jsondb);
            setLatestP([...jsondb, ...jsondb]);
        }
    };
    useEffect(() => {
        let active = true;

        async function fetchdbdata() {
            const db = await fetch(`${Baseurl}api/latestpapers`, {
                method: "GET",
                headers: { "Content-Type": "application/json" },
            });
            if (db.ok && active) {
                const jsondb = await db.json();
                setLatestP([...jsondb, ...jsondb]);
            }
        }

        fetchdbdata();
        return () => {
            active = false;
        };
    }, []);
    if (show > 0) {
        return null;
    }
    return (
        <>
            <div className="mar">
                <p>Latest Question Papers:</p>
                <div className="slideholder">
                    <div className="latestqpmain">
                        {latestP.map((a, idx) => (
                            <div className="Card" key={`${idx}`}>
                                {" "}
                                {a}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

export default LatestQps;

import { useEffect, useState } from "react";
import "./latestqps.css";
import Baseurl from "../url";

function LatestQps({ show }) {
    const [latestP, setLatestP] = useState([]);
    useEffect(() => {
        let active = true;
        async function fetchdbdata() {
            const db = await fetch(`${Baseurl}api/latestpapers`, {
                method: "GET",
                headers: { "Content-Type": "application/json" },
            });
            if (db.ok && active) {
                const jsondb = await db.json();
                console.log(jsondb);
                setLatestP([...jsondb]);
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
                <p className="latestp">Latest Question Papers</p>
                <div className="Latestqpgroupsholder">
                    <div className="group">
                        {latestP.map((a, idx) => (
                            <p className="card" key={idx}>
                                {a}
                            </p>
                        ))}
                    </div>
                    <div className="group">
                        {latestP.map((a, idx) => (
                            <p className="card" key={idx + latestP.length}>
                                {a}
                            </p>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

export default LatestQps;

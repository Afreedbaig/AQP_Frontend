import { useEffect, useState } from "react";
import "./latestqps.css";
import Baseurl from "../url";

function LatestQps({ show }) {
    const [latestP, setLatestP] = useState([]);
    useEffect(() => {
        let active = true;
        SetIsLoading(true);
        async function fetchdbdata() {
            const db = await fetch(`${Baseurl}api/latestpapers`, {
                method: "GET",
                headers: { "Content-Type": "application/json" },
            });
            const jsondb = await db.json();
            if (db.ok && active) {
                console.log(jsondb);
                setLatestP([...jsondb]);
            }
            SetIsLoading(false);
        }

        fetchdbdata();
        return () => {
            active = false;
        };
    }, []);
    if (show > 0) {
        return null;
    }
    const [Isloading, SetIsLoading] = useState(false);
    return (
        <>
            <div className="mar">
                <p className="latestp">Latest Question Papers</p>
                <div className="Latestqpgroupsholder">
                    <div className="group">
                        {latestP.map((a, idx) => (
                            <p className="card" key={`${idx}`}>
                                {a}
                            </p>
                        ))}
                    </div>
                    <div className="group">
                        {latestP.map((a, idx) => (
                            <p className="card" key={`${idx + 45}`}>
                                {a}
                            </p>
                        ))}
                    </div>
                </div>
            </div>
            {Isloading && (
                <div className="Loadingele">
                    <img src="/Lemme Think GIF.gif" alt="" />
                </div>
            )}
        </>
    );
}

export default LatestQps;

import { useEffect, useState } from "react";
import "./latestqps.css";
import Baseurl from "../url";

function LatestQps({ show }) {
    const [latestP, setLatestP] = useState([]);
    const [Isloading, SetIsLoading] = useState(false);

    useEffect(() => {
        SetIsLoading(true);
        async function fetchdbdata() {
            const db = await fetch(`${Baseurl}api/latestpapers`, {
                method: "GET",
                headers: { "Content-Type": "application/json" },
            });
            const jsondb = await db.json();
            if (db.ok) {
                console.log(jsondb);
                setLatestP([...jsondb]);
            }
            SetIsLoading(false);
        }
        fetchdbdata();
    }, []);
    if (show > 0) {
        return <></>;
    }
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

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
                            <div className="card" key={`${idx}`}>
                                <div className="carddivone">
                                    <p style={{ fontWeight: "500" }}>
                                        {" "}
                                        {a.Subject}
                                    </p>
                                    <p style={{ fontSize: "smaller" }}>
                                        {a.University}-{a.Program}-{a.Branch}-
                                        Semester {a.Semester}-{a.Year}
                                    </p>
                                </div>
                                <div className="sembox">
                                    <p>
                                        Sem {a.Semester} -{a.Year}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="group">
                        {latestP.map((a, idx) => (
                            <div className="card" key={`${idx}`}>
                                <div className="carddivone">
                                    <p style={{ fontWeight: "500" }}>
                                        {" "}
                                        {a.Subject}
                                    </p>
                                    <p style={{ fontSize: "smaller" }}>
                                        {a.University}-{a.Program}-{a.Branch}-
                                        Semester {a.Semester}-{a.Year}
                                    </p>
                                </div>
                                <div className="sembox">
                                    <p>
                                        Sem {a.Semester} -{a.Year}
                                    </p>
                                </div>
                            </div>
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

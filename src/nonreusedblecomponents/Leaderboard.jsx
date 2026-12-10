import { useEffect, useState } from "react";
import Navbar from "./navbar";
import "./Leaderboard.css";
import helper from "../helper";
import { useAuth } from "../AuthContext";
import Baseurl from "../url";
function Leaderboard() {
    const { Settoastmessage } = useAuth();
    async function dbfetchreq() {
        const d = await helper(
            `${Baseurl}api/Leaderboard`,
            {
                method: "GET",
                credentials: "include",
            },
            Settoastmessage,
        );
        // console.log(d);
        if (d.arr) {
            setdbdata(d.arr);
        }
    }
    const [dbdata, setdbdata] = useState([]);
    useEffect(() => {
        dbfetchreq();
    }, []);
    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
            }}
        >
            <Navbar />
            <div className="LeaderMain">
                {dbdata.length != 0 && (
                    <div className="Maincontributers PCc">
                        <div className="Maincard bordersilver">
                            <div className="coloreddiv silver">
                                <div className="maincardimg ">
                                    <img
                                        className="maincardprofile"
                                        src={
                                            dbdata[1].Picture
                                                ? dbdata[1].Picture
                                                : "/default.png"
                                        }
                                        alt=""
                                    />
                                </div>
                                <div className="borderring bordersilver"></div>
                            </div>
                            <p
                                style={{
                                    marginTop: "40px",
                                    fontWeight: "bold",
                                }}
                            >
                                #2
                            </p>
                            <p>{dbdata[1].Username}</p>
                            <p>{dbdata[1].Total} Uploads</p>
                        </div>
                        <div className="Maincard Firstprize">
                            <div className="coloreddiv gold">
                                <div className="maincardimg">
                                    <img
                                        className="maincardprofile"
                                        src={
                                            dbdata[0].Picture
                                                ? dbdata[0].Picture
                                                : "/default.png"
                                        }
                                        alt=""
                                    />
                                </div>
                                <div className="borderring bordergold"></div>
                            </div>
                            <p
                                style={{
                                    marginTop: "40px",
                                    fontWeight: "bold",
                                }}
                            >
                                #1
                            </p>
                            <p>{dbdata[0].Username}</p>
                            <p>{dbdata[0].Total} Uploads</p>
                        </div>
                        <div className="Maincard borderbronze ">
                            <div className="coloreddiv bronze">
                                <div className="maincardimg">
                                    <img
                                        className="maincardprofile"
                                        src={
                                            dbdata[2].Picture
                                                ? dbdata[2].Picture
                                                : "/default.png"
                                        }
                                        alt=""
                                    />
                                </div>
                                <div className="borderring borderbronze"></div>
                            </div>
                            <p
                                style={{
                                    marginTop: "40px",
                                    fontWeight: "bold",
                                }}
                            >
                                #3
                            </p>
                            <p>{dbdata[2].Username}</p>
                            <p>{dbdata[2].Total} Uploads</p>
                        </div>
                    </div>
                )}
                {dbdata.length != 0 && (
                    <div className="Maincontributers Mobilee">
                        <div className="MobileDiv1">
                            <div className="Maincard Firstprize">
                                <div className="coloreddiv gold">
                                    <div className="maincardimg">
                                        <img
                                            className="maincardprofile"
                                            src={
                                                dbdata[0].Picture
                                                    ? dbdata[0].Picture
                                                    : "/default.png"
                                            }
                                            alt=""
                                        />
                                    </div>
                                    <div className="borderring bordergold"></div>
                                </div>
                                <p
                                    style={{
                                        marginTop: "40px",
                                        fontWeight: "bold",
                                    }}
                                >
                                    #1
                                </p>
                                <p>{dbdata[0].Username}</p>
                                <p>{dbdata[0].Total} Uploads</p>
                            </div>
                        </div>
                        <div className="MobileDiv2">
                            <div className="Maincard bordersilver">
                                <div className="coloreddiv silver">
                                    <div className="maincardimg ">
                                        <img
                                            className="maincardprofile"
                                            src={
                                                dbdata[1].Picture
                                                    ? dbdata[1].Picture
                                                    : "/default.png"
                                            }
                                            alt=""
                                        />
                                    </div>
                                    <div className="borderring bordersilver"></div>
                                </div>
                                <p
                                    style={{
                                        marginTop: "40px",
                                        fontWeight: "bold",
                                    }}
                                >
                                    #2
                                </p>
                                <p>{dbdata[1].Username}</p>
                                <p>{dbdata[1].Total} Uploads</p>
                            </div>
                            <div className="Maincard borderbronze ">
                                <div className="coloreddiv bronze">
                                    <div className="maincardimg">
                                        <img
                                            className="maincardprofile"
                                            src={
                                                dbdata[2].Picture
                                                    ? dbdata[2].Picture
                                                    : "/default.png"
                                            }
                                            alt=""
                                        />
                                    </div>
                                    <div className="borderring borderbronze"></div>
                                </div>
                                <p
                                    style={{
                                        marginTop: "40px",
                                        fontWeight: "bold",
                                    }}
                                >
                                    #3
                                </p>
                                <p>{dbdata[2].Username}</p>
                                <p>{dbdata[2].Total} Uploads</p>
                            </div>
                        </div>
                    </div>
                )}

                {dbdata.length > 3 && (
                    <div className="RCT">
                        <span className="Rrank">Rank</span>
                        <span className="Contri">Contributer</span>
                        <span className="TP">Total Uploads</span>
                    </div>
                )}
                {dbdata.length > 3 && (
                    <div className="LeaderMid">
                        {dbdata.map((a, idx) => {
                            if (idx > 2) {
                                return (
                                    <div className="Lcard" key={idx}>
                                        <span className="rankspan">
                                            #{idx + 1}
                                        </span>
                                        <div className="W">
                                            <div className="WW">
                                                <img
                                                    className="profileimg"
                                                    src="/default.png"
                                                    alt=""
                                                />
                                                <div
                                                    className={
                                                        "WWa " + `border${idx}`
                                                    }
                                                ></div>
                                            </div>
                                            <span>{a.Username}</span>
                                        </div>
                                        <div className="totalholderdiv">
                                            {a.Total}
                                        </div>
                                    </div>
                                );
                            }
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Leaderboard;

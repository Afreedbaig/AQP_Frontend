import { useAuth } from "../AuthContext";
import Dropdown from "../reuseablecomponents/Dropdown";
import InputDropdownElement from "../reuseablecomponents/InputDropdownElement";
import LatestQps from "./latestquestionpapers";
import "./Searchsection.css";
import helper from "../helper.js";
import { useEffect, useState } from "react";
import Baseurl from "../url.js";
function Searchsection() {
    const { Settoastmessage, user } = useAuth();
    const [inputOptions, setInputOptions] = useState({
        Universityinput: "",
        Attempttype: "Not Specified",
    });
    const [dbUniname, Setdbuniname] = useState([]);
    async function fetchuninames() {
        const getallunis = await fetch(`${Baseurl}api/home`, {
            method: "GET",
        });
        if (getallunis.ok) {
            const res = await getallunis.json();
            Setdbuniname(res.arr);
        } else {
            Setdbuniname([]);
        }
    }
    useEffect(() => {
        fetchuninames();
    }, []);
    const [singleUniversityDetails, setSingleUniversityDetails] = useState({});
    async function getSingleUniversityDetails(name) {
        const singleUniversity = await fetch(`${Baseurl}api/getoneuniinfo`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ uniname: name }),
        });
        if (singleUniversity.ok) {
            const response = await singleUniversity.json();
            setSingleUniversityDetails(response[0]);
        }
    }
    const HandelUniclick = (e) => {
        setInputOptions({
            Universityinput: e.target.innerText,
            University: e.target.innerText,
        });
        getSingleUniversityDetails(e.target.innerText);
    };
    const handelUniChange = (e) => {
        setInputOptions((prev) => ({
            ...prev,
            Universityinput: e.target.value,
        }));
    };
    const [pagenumber, setpagenumber] = useState(1);
    const [fetchedpapers, setfetchedpapers] = useState([]);
    const searchparams = new URLSearchParams();
    const handelSearch = async () => {
        if (inputOptions.University == undefined) {
            return;
        }
        Object.keys(inputOptions).map((a) =>
            searchparams.set(a, inputOptions[a]),
        );
        searchparams.set("page", pagenumber);
        const f = await fetch(
            `${Baseurl}api/searchpaper?${searchparams.toString()}`,
            {
                method: "GET",
            },
        );
        const fr = await f.json();
        console.log(fr);
        if (f.ok) {
            if (fr.length > 0) {
                setmobileclose(true);
                setfetchedpapers(fr);
            } else {
                Settoastmessage("Try selecting less or different filters");
            }
            return;
        }
    };
    const [showpreview, setshowpreview] = useState("");
    const [signedurls, Setsignedurls] = useState({});
    const handelPreviewclick = async (id, filekey) => {
        if (!(user && user.username)) {
            return;
        }
        if (signedurls[id] && signedurls[id].expiresIn < Date.now()) {
            return;
        }

        const prevurl = await helper(`${Baseurl}api/get-pdf-for-preview`, {
            method: "post",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ Filekey: filekey }),
        });
        const urlandexpiry = prevurl;
        Setsignedurls((prev) => ({ ...prev, [id]: urlandexpiry }));
    };
    const [mobileclose, setmobileclose] = useState(false);
    return (
        <div>
            <div
                className={
                    mobileclose ? "mobileclose SearchMaindiv " : "SearchMaindiv"
                }
            >
                <div>
                    <label className="lablee" htmlFor="inst">
                        University :{" "}
                    </label>
                    <InputDropdownElement
                        value={inputOptions.Universityinput}
                        Handeluniselect={HandelUniclick}
                        list={dbUniname}
                        change={handelUniChange}
                    />
                </div>
                <div>
                    <label className="lablee" htmlFor="prog">
                        program :{" "}
                    </label>
                    <Dropdown
                        list={
                            singleUniversityDetails.length != 0
                                ? Object.keys(singleUniversityDetails)
                                : []
                        }
                        value={inputOptions.Program ? inputOptions.Program : ""}
                        Onclick={(e) =>
                            setInputOptions((prev) => ({
                                ...prev,
                                Program: e.target.innerText,
                            }))
                        }
                    />
                </div>
                <div>
                    <label className="lablee" htmlFor="bran">
                        branch :{" "}
                    </label>
                    <Dropdown
                        list={
                            inputOptions.Program && inputOptions.Program != ""
                                ? Object.keys(
                                      singleUniversityDetails[
                                          inputOptions.Program
                                      ],
                                  )
                                : []
                        }
                        value={inputOptions.Branch ? inputOptions.Branch : ""}
                        Onclick={(e) => {
                            setInputOptions((prev) => ({
                                ...prev,
                                Branch: e.target.innerText,
                            }));
                        }}
                    />
                </div>
                <div>
                    <label className="lablee" htmlFor="y">
                        year:{" "}
                    </label>
                    <Dropdown
                        list={
                            inputOptions.Branch && inputOptions.Branch != ""
                                ? Array.from(
                                      {
                                          length:
                                              new Date().getFullYear() - 1999,
                                      },
                                      (_, i) => i + 2000,
                                  )
                                : []
                        }
                        value={inputOptions.Year ? inputOptions.Year : ""}
                        Onclick={(e) =>
                            setInputOptions((prev) => ({
                                ...prev,
                                Year: e.target.innerText,
                            }))
                        }
                    />
                </div>
                <div>
                    <label className="lablee" htmlFor="Sem">
                        semester :
                    </label>
                    <Dropdown
                        list={
                            inputOptions.Branch && inputOptions.Branch != ""
                                ? Array.from(
                                      {
                                          length: singleUniversityDetails[
                                              inputOptions.Program
                                          ][inputOptions.Branch],
                                      },
                                      (_, i) => i + 1,
                                  )
                                : []
                        }
                        value={
                            inputOptions.Semester ? inputOptions.Semester : ""
                        }
                        Onclick={(e) =>
                            setInputOptions((prev) => ({
                                ...prev,
                                Semester: e.target.innerText,
                            }))
                        }
                    />
                </div>
                <div>
                    <label className="lablee" htmlFor="MY">
                        Month :{" "}
                    </label>
                    <Dropdown
                        list={
                            inputOptions.Semester && inputOptions.Semester != ""
                                ? Array.from(
                                      {
                                          length: 12,
                                      },
                                      (_, i) => i + 1,
                                  )
                                : []
                        }
                        value={inputOptions.Month ? inputOptions.Month : ""}
                        Onclick={(e) =>
                            setInputOptions((prev) => ({
                                ...prev,
                                Month: e.target.innerText,
                            }))
                        }
                    />
                </div>
                <div>
                    <label className="lablee" htmlFor="MY">
                        Exam Type :
                    </label>
                    <Dropdown
                        list={
                            inputOptions.Semester && inputOptions.Semester != ""
                                ? ["Regular", "Supplementary", "Both"]
                                : []
                        }
                        value={
                            inputOptions.Assesmenttype
                                ? inputOptions.Assesmenttype
                                : ""
                        }
                        Onclick={(e) =>
                            setInputOptions((prev) => ({
                                ...prev,
                                Assesmenttype: e.target.innerText,
                            }))
                        }
                    />
                </div>
                <div>
                    <label className="lablee" htmlFor="MY">
                        Sem Type :
                    </label>
                    <Dropdown
                        placeholder={"Not Specified"}
                        list={
                            inputOptions.Semester && inputOptions.Semester != ""
                                ? ["Not Specified", "Mid-Sem", "End-Sem"]
                                : []
                        }
                        value={
                            inputOptions.Attempttype
                                ? inputOptions.Attempttype
                                : ""
                        }
                        Onclick={(e) =>
                            setInputOptions((prev) => ({
                                ...prev,
                                Attempttype: e.target.innerText,
                            }))
                        }
                    />
                </div>
            </div>
            <div
                className={
                    mobileclose
                        ? "mobileclose searchbtnholder "
                        : "searchbtnholder "
                }
            >
                <button className="Searchbtn" onClick={handelSearch}>
                    search
                </button>
            </div>
            {mobileclose && (
                <div className="mobilelist">
                    {Object.keys(inputOptions).map((a) => {
                        if (a != "Universityinput") {
                            return (
                                <>
                                    <span>
                                        {a} : {inputOptions[a]}
                                    </span>
                                    <br />
                                </>
                            );
                        }
                    })}
                    <br />
                    <span
                        onClick={() => setmobileclose(false)}
                        style={{ fontWeight: "bold" }}
                    >
                        Edit Filters
                    </span>
                </div>
            )}

            {fetchedpapers.length > 0 && (
                <div className="Searchres">
                    {fetchedpapers.map((a) => (
                        <div className="searchrescard" key={a.Name}>
                            <div className="searchtop">
                                <span className="searchname">{a.Name}</span>
                                <div className="searchcardinnerdiv">
                                    <span
                                        style={{
                                            cursor: "pointer",
                                            userSelect: "none",
                                        }}
                                        onClick={() => {
                                            setshowpreview((prev) =>
                                                prev == a._id ? "" : a._id,
                                            );
                                            if (showpreview != a._id) {
                                                handelPreviewclick(
                                                    a._id,
                                                    a.Filekey,
                                                );
                                            }
                                        }}
                                    >
                                        preview
                                    </span>
                                    <button>download</button>
                                </div>
                            </div>
                            {showpreview == a._id && (
                                <div className="searchbottom">
                                    {user && user.username ? (
                                        <iframe
                                            src={signedurls[a._id]?.url}
                                            className="FrameS"
                                        ></iframe>
                                    ) : (
                                        <span>
                                            you have to login to preview or
                                            download!!!
                                        </span>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
            {<LatestQps show={fetchedpapers.length} />}
        </div>
    );
}

export default Searchsection;

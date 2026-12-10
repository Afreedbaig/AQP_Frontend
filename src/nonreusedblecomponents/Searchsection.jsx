import { useAuth } from "../AuthContext";
import Dropdown from "../reuseablecomponents/Dropdown";
import InputDropdownElement from "../reuseablecomponents/InputDropdownElement";
import LatestQps from "./latestquestionpapers";
import "./Searchsection.css";
import helper from "../helper.js";
import { useEffect, useState } from "react";
import Baseurl from "../url.js";
import { useSearchParams } from "react-router-dom";
function Searchsection() {
    const [Searchparam, setSearchparams] = useSearchParams();
    const [dbUniname, Setdbuniname] = useState([]);
    const [fetchedpapers, setfetchedpapers] = useState([]);
    async function fetchuninames() {
        const getallunis = await fetch(`${Baseurl}api/home`, {
            method: "GET",
        });
        if (getallunis.ok) {
            const res = await getallunis.json();
            // console.log(res);
            Setdbuniname(res);
        } else {
            Setdbuniname([]);
        }
    }
    useEffect(() => {
        fetchuninames();
    }, []);
    useEffect(() => {
        const University = Searchparam.get("University");
        if (University == undefined || dbUniname.includes(University) != true) {
            setInputOptions({
                Universityinput: "",
                Assesmenttype: "Not Specified",
            });
            return;
        }
        const Program = Searchparam.get("Program");
        const Branch = Searchparam.get("Branch");
        const Year = Searchparam.get("Year");
        const Semester = Searchparam.get("Semester");
        const Month = Searchparam.get("Month");
        const Examtype = Searchparam.get("Examtype");
        const Semtype = Searchparam.get("Semtype");
        const Endobj = {
            University,
            Program,
            Branch,
            Year,
            Semester,
            Month,
            Examtype,
            Semtype,
        };
        const searchdata = new URLSearchParams();
        Object.keys(Endobj).map((a) => {
            if (Endobj[a]) searchdata.set(a, Endobj[a]);
        });
        const sendSearchreq = async () => {
            const f = await fetch(
                `${Baseurl}api/searchpaper?${searchdata.toString()}`,
                {
                    method: "GET",
                },
            );
            const databack = await f.json();
            if (f.ok && databack && databack.length > 0) {
                if (Object.keys(singleUniversityDetails).length == 0) {
                    getSingleUniversityDetails(University);
                }
                setfetchedpapers(databack);
                Object.keys(Endobj).map((a) => {
                    if (Endobj[a] != null) {
                        setInputOptions((prev) => ({
                            ...prev,
                            [a]: Endobj[a],
                        }));
                    }
                });
                // console.log(Endobj);
                setInputOptions((prev) => {
                    // console.log(prev);
                    return {
                        ...prev,
                        Universityinput: University,
                    };
                });
            } else {
                Settoastmessage("No papers found. try with less filters.");
                if (fetchedpapers.length > 0) {
                    setfetchedpapers([]);
                }
            }
        };
        sendSearchreq();
    }, [Searchparam.toString(), dbUniname]);

    const { Settoastmessage, user } = useAuth();
    const width = window.matchMedia("(max-width:600px)").matches;

    const [inputOptions, setInputOptions] = useState({
        Universityinput: "",
    });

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
    const searchparams = new URLSearchParams();
    const handelSearch = async () => {
        if (
            inputOptions.University == undefined ||
            inputOptions.Universityinput == ""
        ) {
            // console.log(inputOptions);
            setSearchparams();
            setfetchedpapers([]);
            return;
        }
        Object.keys(inputOptions).map((a) =>
            searchparams.set(a, inputOptions[a]),
        );
        searchparams.set("page", pagenumber);
        setSearchparams(searchparams);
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
    const months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ];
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
                        clear={() => {
                            setInputOptions((prev) => ({
                                ...prev,
                                Universityinput: "",
                            }));
                        }}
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
                            Object.keys(singleUniversityDetails).length != 0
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
                            inputOptions.Program &&
                            inputOptions.Program != "" &&
                            Object.keys(singleUniversityDetails).length != 0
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
                            inputOptions.Branch &&
                            inputOptions.Branch != "" &&
                            Object.keys(singleUniversityDetails).length != 0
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
                            inputOptions.Branch &&
                            inputOptions.Branch != "" &&
                            Object.keys(singleUniversityDetails).length != 0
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
                            inputOptions.Semester &&
                            inputOptions.Semester != "" &&
                            Object.keys(singleUniversityDetails).length != 0
                                ? months
                                : []
                        }
                        value={
                            inputOptions.Month
                                ? months.indexOf(inputOptions.Month) + 1
                                : ""
                        }
                        Onclick={(e) =>
                            setInputOptions((prev) => ({
                                ...prev,
                                Month: months.indexOf(e.target.innerText) + 1,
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
                            inputOptions.Semester &&
                            inputOptions.Semester != "" &&
                            Object.keys(singleUniversityDetails).length != 0
                                ? ["Regular", "Supplementary", "Both"]
                                : []
                        }
                        value={
                            inputOptions.Examtype ? inputOptions.Examtype : ""
                        }
                        Onclick={(e) =>
                            setInputOptions((prev) => ({
                                ...prev,
                                Examtype: e.target.innerText,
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
                            inputOptions.Semester &&
                            inputOptions.Semester != "" &&
                            Object.keys(singleUniversityDetails).length != 0
                                ? ["Not Specified", "Mid-Sem", "End-Sem"]
                                : []
                        }
                        value={inputOptions.Semtype ? inputOptions.Semtype : ""}
                        Onclick={(e) =>
                            setInputOptions((prev) => ({
                                ...prev,
                                Semtype: e.target.innerText,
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
                                            if (width) {
                                                window.open(
                                                    `${signedurls[a._id]?.url}`,
                                                    "_blank",
                                                    "noopener,noreferrer",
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
                                        width ? null : (
                                            <iframe
                                                src={signedurls[a._id]?.url}
                                                className="FrameS"
                                            ></iframe>
                                        )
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

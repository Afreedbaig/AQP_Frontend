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
    const [mobileclose, setmobileclose] = useState(false);
    const [Searchparam, setSearchparams] = useSearchParams();
    const [dbUniname, Setdbuniname] = useState([]);
    const [fetchedpapers, setfetchedpapers] = useState([]);
    useEffect(() => {
        fetchuninames();
    }, []);
    useEffect(() => {
        const University = Searchparam.get("University");
        if (University == null || dbUniname.includes(University) == false) {
            setInputOptions({
                Universityinput: "",
            });
            setfetchedpapers([]);
            setmobileclose(false);
            setIsLoading(false);
            return;
        }
        setIsLoading(true);
        const Program = Searchparam.get("Program");
        const Branch = Searchparam.get("Branch");
        const Year = Searchparam.get("Year");
        const Semester = Searchparam.get("Semester");
        const Month = Searchparam.get("Month");
        const Examtype = Searchparam.get("Examtype");
        const Semtype = Searchparam.get("Semtype");
        const Page = Searchparam.get("Page");
        const endobj = {
            University,
            Program,
            Branch,
            Year,
            Semester,
            Month,
            Examtype,
            Semtype,
        };
        const Endobj = Object.fromEntries(
            Object.entries(endobj).filter(([_, value]) => value != null),
        );
        const searchdata = new URLSearchParams();
        Object.keys(Endobj).map((a) => {
            searchdata.set(a, Endobj[a]);
        });
        if (Page == null || parseInt(Page) == NaN) {
            searchdata.set("Page", 1);
            setpagenumber(1);
        } else {
            searchdata.set("Page", Page);
            setpagenumber(parseInt(Page));
        }
        const sendSearchreq = async () => {
            const f = await fetch(
                `${Baseurl}api/searchpaper?${searchdata.toString()}`,
                {
                    method: "GET",
                },
            );
            const databack = await f.json();
            if (f.ok && databack && databack.total > 0) {
                if (Object.keys(singleUniversityDetails).length == 0) {
                    getSingleUniversityDetails(University);
                }
                settotalqps(databack.total);
                setfetchedpapers(databack.arr);
                Object.keys(Endobj).map((a) => {
                    setInputOptions((prev) => ({
                        ...prev,
                        [a]: Endobj[a],
                    }));
                });
                setInputOptions((prev) => {
                    return {
                        ...prev,
                        Universityinput: University,
                    };
                });
                setmobileclose(true);
            } else {
                Settoastmessage("No papers found. try with less filters.");
                if (fetchedpapers.length > 0) {
                    setfetchedpapers([]);
                }
                setmobileclose(false);
            }
        };
        sendSearchreq();
        setIsLoading(false);
    }, [Searchparam.toString(), dbUniname]);

    async function fetchuninames() {
        const getallunis = await fetch(`${Baseurl}api/home`, {
            method: "GET",
        });
        if (getallunis.ok) {
            const res = await getallunis.json();
            Setdbuniname(res);
        } else {
            Setdbuniname([]);
        }
    }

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
        const response = await singleUniversity.json();
        if (response.Errmessage) {
            Settoastmessage(response.Errmessage);
            setSingleUniversityDetails([]);
        }
        if (singleUniversity.ok) {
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
    const [totalqps, settotalqps] = useState();
    const handelSearch = async () => {
        const searchparams = new URLSearchParams();
        setIsLoading(true);
        if (
            inputOptions.University == undefined ||
            inputOptions.Universityinput == ""
        ) {
            setSearchparams();
            setfetchedpapers([]);
            setIsLoading(false);
            return;
        }
        Object.keys(inputOptions).map((a) => {
            if (a != "Universityinput") searchparams.set(a, inputOptions[a]);
        });
        searchparams.set("page", pagenumber);
        setSearchparams(searchparams);
    };
    const [showpreview, setshowpreview] = useState("");
    const [signedurls, Setsignedurls] = useState({});
    const handelPreviewclick = async (id, filekey) => {
        if (showpreview == id) {
            setshowpreview("");
            return;
        }
        setIsLoading(true);
        if (signedurls[id] && signedurls[id].expiresIn > Date.now()) {
            setshowpreview(id);
            if (width) {
                window.open(
                    `${signedurls[id].url}`,
                    "_blank",
                    "noopener,noreferrer",
                );
            }
        } else if (user && user.username) {
            const prevurl = await helper(`${Baseurl}api/get-pdf-for-preview`, {
                method: "post",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ Filekey: filekey }),
            });
            const urlandexpiry = prevurl;
            Setsignedurls((prev) => ({ ...prev, [id]: urlandexpiry }));
            setshowpreview(id);
            if (width) {
                window.open(
                    `${urlandexpiry.url}`,
                    "_blank",
                    "noopener,noreferrer",
                );
            }
        }
        setIsLoading(false);
    };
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
    const [btndownloading, setbtndownloading] = useState(false);
    const Handeldownload = async (a) => {
        if (!(user && user.username)) {
            return Settoastmessage("Please login to download the file");
        }
        setbtndownloading(true);
        Settoastmessage("Downloading please wait....");
        try {
            if (signedurls[a._id] && signedurls[a._id].expiresIn > Date.now()) {
                // console.log("hi");
                const res = await fetch(signedurls[a._id].url);
                const blob = await res.blob();
                const bloburl = window.URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = bloburl;
                link.download = `qestinoEra-${a.Name}-.pdf`;
                document.body.appendChild(link);
                link.click();
                link.remove();
                window.URL.revokeObjectURL(bloburl);
            } else {
                const prevurl = await helper(
                    `${Baseurl}api/get-pdf-for-preview`,
                    {
                        method: "post",
                        headers: { "Content-Type": "application/json" },
                        credentials: "include",
                        body: JSON.stringify({ Filekey: a.Filekey }),
                    },
                );
                const urlandexpiry = prevurl;
                Setsignedurls((prev) => ({ ...prev, [a._id]: urlandexpiry }));
                const res = await fetch(prevurl.url);
                const blob = await res.blob();
                const bloburl = window.URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = bloburl;
                link.download = `qestinoEra-${a.Name}-.pdf`;
                document.body.appendChild(link);
                link.click();
                link.remove();
                window.URL.revokeObjectURL(bloburl);
            }
        } catch (error) {
            Settoastmessage("An error while occured please try again");
        } finally {
            setbtndownloading(false);
        }
    };
    const [Isloading, setIsLoading] = useState(true);

    return (
        <div>
            {!mobileclose && (
                <div className="NNN">
                    <div className="SearchMaindiv">
                        <div>
                            <label className="lablee" htmlFor="inst">
                                University :{" "}
                            </label>
                            <InputDropdownElement
                                clear={() => {
                                    setInputOptions((prev) => ({
                                        Universityinput: "",
                                        University: "",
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
                                img={"/graduation-cap.png"}
                                list={
                                    Object.keys(singleUniversityDetails)
                                        .length != 0 && inputOptions.University
                                        ? Object.keys(singleUniversityDetails)
                                        : []
                                }
                                value={
                                    inputOptions.Program
                                        ? inputOptions.Program
                                        : ""
                                }
                                Onclick={(e) =>
                                    setInputOptions((prev) => ({
                                        ...prev,
                                        Program: e.target.innerText,
                                    }))
                                }
                                color="purple"
                            />
                        </div>
                        <div>
                            <label className="lablee" htmlFor="bran">
                                branch :{" "}
                            </label>
                            <Dropdown
                                img={"/academic-research.png"}
                                list={
                                    inputOptions.Program &&
                                    inputOptions.Program != "" &&
                                    Object.keys(singleUniversityDetails)
                                        .length != 0
                                        ? Object.keys(
                                              singleUniversityDetails[
                                                  inputOptions.Program
                                              ],
                                          )
                                        : []
                                }
                                value={
                                    inputOptions.Branch
                                        ? inputOptions.Branch
                                        : ""
                                }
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
                                img={"/years.png"}
                                list={
                                    inputOptions.Branch &&
                                    inputOptions.Branch != "" &&
                                    Object.keys(singleUniversityDetails)
                                        .length != 0
                                        ? Array.from(
                                              {
                                                  length:
                                                      new Date().getFullYear() -
                                                      1999,
                                              },
                                              (_, i) => i + 2000,
                                          )
                                        : []
                                }
                                value={
                                    inputOptions.Year ? inputOptions.Year : ""
                                }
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
                                img={"/program.png"}
                                list={
                                    inputOptions.Branch &&
                                    inputOptions.Branch != "" &&
                                    Object.keys(singleUniversityDetails)
                                        .length != 0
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
                                    inputOptions.Semester
                                        ? inputOptions.Semester
                                        : ""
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
                                img={"/month.png"}
                                list={
                                    inputOptions.Semester &&
                                    inputOptions.Semester != "" &&
                                    Object.keys(singleUniversityDetails)
                                        .length != 0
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
                                        Month:
                                            months.indexOf(e.target.innerText) +
                                            1,
                                    }))
                                }
                            />
                        </div>
                        <div>
                            <label className="lablee" htmlFor="MY">
                                Exam Type :
                            </label>
                            <Dropdown
                                img={"/education.png"}
                                list={
                                    inputOptions.Semester &&
                                    inputOptions.Semester != "" &&
                                    Object.keys(singleUniversityDetails)
                                        .length != 0
                                        ? ["Regular", "Supplementary", "Both"]
                                        : []
                                }
                                value={
                                    inputOptions.Examtype
                                        ? inputOptions.Examtype
                                        : ""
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
                                img={"/programs.png"}
                                placeholder={"Not Specified"}
                                list={
                                    inputOptions.Semester &&
                                    inputOptions.Semester != "" &&
                                    Object.keys(singleUniversityDetails)
                                        .length != 0
                                        ? [
                                              "Not Specified",
                                              "Mid-Sem",
                                              "End-Sem",
                                          ]
                                        : []
                                }
                                value={
                                    inputOptions.Semtype
                                        ? inputOptions.Semtype
                                        : ""
                                }
                                Onclick={(e) =>
                                    setInputOptions((prev) => ({
                                        ...prev,
                                        Semtype: e.target.innerText,
                                    }))
                                }
                            />
                        </div>
                    </div>
                    <div className="searchbtnholder ">
                        <button className="Searchbtn" onClick={handelSearch}>
                            search
                        </button>
                    </div>
                </div>
            )}

            {mobileclose && (
                <div className="mobilelist">
                    <span style={{ fontWeight: "500" }}>
                        {" "}
                        Showing results for:
                    </span>
                    <span className="FilterItem">
                        {inputOptions.University}
                    </span>

                    <span
                        onClick={() => setmobileclose(false)}
                        className="FilterButton"
                    >
                        Edit Filters
                    </span>
                    <div className="Verticalline"></div>
                    <div className="Onlyinpc">
                        {Object.keys(inputOptions).map((a) => {
                            if (a != "Universityinput" && a != "University") {
                                if (a == "Semester") {
                                    return (
                                        <span className="FilterItems">
                                            Semester {inputOptions[a]}
                                        </span>
                                    );
                                }
                                return (
                                    <span className="FilterItems">
                                        {inputOptions[a]}
                                    </span>
                                );
                            }
                        })}
                    </div>
                </div>
            )}
            <div className="Onlyonmobile">
                {Object.keys(inputOptions).map((a) => {
                    if (a != "Universityinput" && a != "University") {
                        if (a == "Semester") {
                            return (
                                <span className="FilterItems">
                                    Semester {inputOptions[a]}
                                </span>
                            );
                        }
                        return (
                            <span className="FilterItems">
                                {inputOptions[a]}
                            </span>
                        );
                    }
                })}
            </div>
            {fetchedpapers.length > 0 && (
                <div
                    className="Searchres"
                    style={{ backgroundColor: "transparent" }}
                >
                    {fetchedpapers.map((a) => (
                        <div className="searchrescard" key={a._id}>
                            <div className="searchtop">
                                <div
                                    style={{
                                        // backgroundColor: "gray ",
                                        padding: "2px 10px",
                                    }}
                                >
                                    <img
                                        src="pdf.png"
                                        alt=""
                                        className="pdfimg"
                                    />
                                </div>
                                <div className="PdfCardMid">
                                    <div className="InsidePdfCardMid">
                                        <p>{a.University} </p>
                                        <span className="horizontalDash"></span>
                                        <p>{a.Program}</p>
                                        <span className="horizontalDash"></span>
                                        <p>{a.Subject}</p>
                                    </div>
                                    <div className="PdfCard2">
                                        <span>Semester {a.Semester} </span>
                                        {a.Year != undefined && (
                                            <span>Year {a.Year}</span>
                                        )}
                                        {a.Examtype != "Both" ? (
                                            <span>{a.Examtype}</span>
                                        ) : (
                                            <span>Regular/Supple</span>
                                        )}
                                    </div>
                                </div>
                                <div className="searchcardinnerdiv Hehe">
                                    <button
                                        style={{
                                            cursor: "pointer",
                                            userSelect: "none",
                                            backgroundColor: "transparent",
                                            padding: "8px 12px",
                                            borderRadius: "10px",
                                            border: "3px solid #e1e3e6",
                                        }}
                                        onClick={() => {
                                            handelPreviewclick(
                                                a._id,
                                                a.Filekey,
                                            );
                                        }}
                                    >
                                        {showpreview ? "Close " : "preview"}
                                    </button>
                                    <button
                                        disabled={btndownloading}
                                        onClick={() => Handeldownload(a)}
                                        className="download-btn"
                                    >
                                        download
                                    </button>
                                </div>
                            </div>
                            <div className="MB">
                                <button
                                    style={{
                                        cursor: "pointer",
                                        userSelect: "none",
                                        backgroundColor: "transparent",
                                        padding: "8px 12px",
                                        borderRadius: "10px",
                                        border: "3px solid #e1e3e6",
                                    }}
                                    onClick={() => {
                                        handelPreviewclick(a._id, a.Filekey);
                                    }}
                                >
                                    {showpreview ? "Close " : "preview"}
                                </button>
                                <button
                                    disabled={btndownloading}
                                    onClick={() => Handeldownload(a)}
                                    className="download-btn"
                                >
                                    download
                                </button>
                            </div>
                            {showpreview == a._id && !width && (
                                <div className="searchbottom">
                                    {user && user.username ? (
                                        // width ? null : (
                                        <iframe
                                            src={signedurls[a._id].url}
                                            className="FrameS"
                                        ></iframe>
                                    ) : (
                                        // )
                                        <span>
                                            you have to login to preview or
                                            download!!!
                                        </span>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                    <div>
                        <button
                            style={{
                                display: pagenumber == 1 ? "none" : "inline",
                            }}
                            onClick={() => {
                                setpagenumber(pagenumber - 1);
                                setSearchparams((prev) => {
                                    const next = new URLSearchParams(prev);
                                    next.set("Page", String(pagenumber - 1));
                                    return next;
                                });
                            }}
                        >
                            prev
                        </button>{" "}
                        <span>{pagenumber}</span>{" "}
                        <button
                            style={{
                                display:
                                    pagenumber * 5 > totalqps
                                        ? "none"
                                        : "inline",
                            }}
                            onClick={() => {
                                setSearchparams((prev) => {
                                    const next = new URLSearchParams(prev);
                                    next.set("Page", String(pagenumber + 1));
                                    return next;
                                });
                            }}
                        >
                            Next
                        </button>
                    </div>
                </div>
            )}
            {<LatestQps show={fetchedpapers.length} />}
            {Isloading && (
                <div className="Loadingele">
                    <img src="/Lemme Think GIF.gif" alt="" />
                </div>
            )}
        </div>
    );
}

export default Searchsection;

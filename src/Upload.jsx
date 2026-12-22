import { useEffect, useRef, useState } from "react";
import imagesToCappedPdf from "./Uploadimgtopdfhelper.js";
import Baseurl from "./url.js";
import "./Uploadfile.css";
import Navbar from "./nonreusedblecomponents/navbar";
import { useAuth } from "./AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import helper from "./helper.js";
import InputDropdownElement from "./reuseablecomponents/InputDropdownElement.jsx";
import Dropdown from "./reuseablecomponents/Dropdown.jsx";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";
import workerUrl from "pdfjs-dist/build/pdf.worker.mjs?url";
pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
function Uploadfile({ refreshPage }) {
    const [mobwidth, setmobwidth] = useState(
        window.matchMedia("(max-width:600px)").matches,
    );
    const { user, Settoastmessage } = useAuth();
    const pdfinputref = useRef(null);
    const imgtopdfref = useRef(null);
    const navigate = useNavigate();
    const [dbdata, setdbdata] = useState([]);
    const [listofunis, Setlistofunis] = useState([]);
    const [pdfpreviewurl, setpdfpreviewurl] = useState("");
    const [imgprevurls, setimgprevurls] = useState([]);
    const [formdeatils, setformdetails] = useState({
        UniversityInput: "",
    });
    const [uploading, setUploading] = useState(false);
    const unilistcollector = async () => {
        if (user == null || user.username == undefined) {
            navigate("/login");
            Settoastmessage("Please Login to upload");
        }
        const Unii = await helper(
            `${Baseurl}api/upload-filter-options`,
            {
                method: "GET",
                credentials: "include",
            },
            Settoastmessage,
        );
        if (Unii) {
            const res = Unii;
            Setlistofunis(res.arr);
        } else {
            Setlistofunis([]);
            Settoastmessage(
                "Error while fetching Universities List. Please try again",
            );
        }
    };
    useEffect(() => {
        unilistcollector();
        setmobwidth(window.matchMedia("(max-width:600px)").matches);
    }, []);

    async function Handeluniselect(e) {
        if (
            formdeatils.University &&
            formdeatils.University == e.target.innerText
        ) {
            setformdetails(() => ({
                UniversityInput: "",
                University: "",
            }));
            return;
        }
        const res = await helper(
            `${Baseurl}api/getoneuniinfo`,
            {
                method: "POST",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    uniname: e.target.innerText,
                }),
            },
            Settoastmessage,
        );

        if (Array.isArray(res) && res.length != 0) {
            setdbdata(res);
            setformdetails(() => ({
                UniversityInput: e.target.innerText,
                University: e.target.innerText,
            }));
        } else {
            setdbdata([]);
            Settoastmessage("Error while fetching University details.");
        }
    }

    const HandelSubmit = async () => {
        if (
            (imgprevurls.length == 0 && pdfpreviewurl.length == 0) ||
            (imgprevurls.length != 0 && pdfpreviewurl.length != 0)
        )
            return Settoastmessage(
                "Selection Error please try selecting again!!!",
            );
        let file;
        if (imgprevurls.length != 0) {
            const urls = imgprevurls.map((a) => a.url);
            file = await imagesToCappedPdf(urls);
        } else {
            file = pdfpreviewurl;
            // console.log(pdfpreviewurl);
        }

        const arr = Object.keys(formdeatils);
        setUploading(true);
        const reqqq = [
            "University",
            "Program",
            "Branch",
            "Semester",
            "Year",
            "Examtype",
            "Subject",
        ];
        for (let i of reqqq) {
            if (arr.includes(i) == false) {
                Settoastmessage(`Please enter ${i} and try again.`);
                setUploading(false);
                return;
            }
        }
        try {
            const res = await helper(
                `${Baseurl}api/get-upload-url`,
                {
                    method: "POST",
                    credentials: "include",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        fileName: `${formdeatils.University}-${formdeatils.Program}-${formdeatils.Branch}-${formdeatils.Semester}`,
                    }),
                },
                Settoastmessage,
            );
            const { uploadUrl, fileKey } = res;
            const uploadResponse = await fetch(uploadUrl, {
                method: "PUT",
                headers: { "Content-Type": "application/pdf" },
                body: file,
            });
            if (uploadResponse.ok) {
                const dbupdation = await helper(
                    `${Baseurl}api/dbupload`,
                    {
                        method: "POST",
                        credentials: "include",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            Username: user.username,
                            University: formdeatils.University,
                            Branch: formdeatils.Branch,
                            Program: formdeatils.Program,
                            Semester: formdeatils.Semester,
                            Year: formdeatils.Year,
                            Month: formdeatils.Month,
                            Filekey: fileKey,
                            Subject: formdeatils.Subject,
                            Examtype: formdeatils.Examtype,
                            Semtype: formdeatils.Semtype,
                        }),
                    },
                    Settoastmessage,
                );

                if (dbupdation.message == "database updation is successful") {
                    Settoastmessage("PDF uploaded successfully!");
                    refreshPage((prev) => prev + 1);
                }
            } else {
                Settoastmessage("Upload failed!");
            }
        } catch (err) {
            Settoastmessage(
                "it seems there was a network error.Please report to the admin",
            );
        } finally {
            setUploading(false);
        }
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
    const [pdfpagenumber, Setpdfpagenumber] = useState();
    const onDocumentLoadSuccess = ({ numPages: total }) => {
        Setpdfpagenumber(total);
    };
    const pdfinputhandeler = (e) => {
        const file = e.target.files;
        const f = e.target.files?.[0];
        if (f) {
            if (f.size > 5 * 1024 * 1024) {
                Settoastmessage("The file size should be less than 5 MB");
                return;
            }
            if (!file) {
                setpdfpreviewurl(null);
                return;
            }
            console.log("hi");
            const hehe = URL.createObjectURL(e.target.files[0]);
            console.log(hehe);
            setpdfpreviewurl(hehe);
        } else {
            Settoastmessage("Please Select a PDF file.");
        }
    };
    const imagesinputhandeler = (e) => {
        const file = e.target.files;
        const f = e.target.files?.[0];
        if (!f) return;
        let urlarray = [];
        for (let i = 0; i < file.length; i++) {
            urlarray.push({
                url: URL.createObjectURL(file[i]),
                id: crypto.randomUUID(),
            });
        }
        // console.log([urlarray[0].url]);
        setimgprevurls((prev) => {
            if (prev.length > 0) return [...prev, ...urlarray];
            else {
                return urlarray;
            }
        });
        console.log(imgprevurls.length);
        if (imgprevurls.length == 0)
            setTimeout(() => {
                setmakeitappear("towidth");
            }, 200);

        imgtopdfref.current.value = "";
    };
    const [makeitappear, setmakeitappear] = useState("");

    return (
        <>
            <Navbar />
            <div className="uploadmainbox">
                <div>
                    <label htmlFor="Uni">
                        University Name
                        <span style={{ color: "red", ariaHidden: "true" }}>
                            *
                        </span>
                        :
                    </label>
                    <InputDropdownElement
                        clear={() => {
                            setformdetails((prev) => ({
                                ...prev,
                                UniversityInput: "",
                            }));
                        }}
                        value={formdeatils.UniversityInput}
                        change={(e) => {
                            setformdetails((c) => ({
                                ...c,
                                UniversityInput: e.target.value,
                            }));
                        }}
                        list={listofunis}
                        Handeluniselect={Handeluniselect}
                    />
                </div>
                <div>
                    <label htmlFor="prog">
                        Program
                        <span style={{ color: "red", ariaHidden: "true" }}>
                            *
                        </span>{" "}
                        :{" "}
                    </label>
                    <Dropdown
                        img={"/graduation-cap.png"}
                        Onclick={(e) => {
                            if (
                                formdeatils.Program &&
                                formdeatils.Program == e.target.innerText
                            ) {
                                setformdetails((prev) => ({
                                    ...prev,
                                    Program: null,
                                }));
                            } else {
                                setformdetails((prev) => ({
                                    ...prev,
                                    Program: e.target.innerText,
                                }));
                            }
                        }}
                        value={formdeatils.Program ? formdeatils.Program : ""}
                        list={
                            formdeatils.University ? Object.keys(dbdata[0]) : []
                        }
                    />
                </div>
                <div>
                    <label htmlFor="branch">
                        {" "}
                        Branch
                        <span style={{ color: "red", ariaHidden: "true" }}>
                            *
                        </span>{" "}
                        :{" "}
                    </label>

                    <Dropdown
                        img={"/academic-research.png"}
                        Onclick={(e) => {
                            if (
                                formdeatils.Branch &&
                                formdeatils.Branch == e.target.innerText
                            ) {
                                setformdetails((prev) => ({
                                    ...prev,
                                    Branch: null,
                                }));
                            } else {
                                setformdetails((prev) => ({
                                    ...prev,
                                    Branch: e.target.innerText,
                                }));
                            }
                        }}
                        value={formdeatils.Branch ? formdeatils.Branch : ""}
                        list={
                            formdeatils.Program != undefined
                                ? Object.keys(dbdata[0][formdeatils.Program])
                                : []
                        }
                    />
                </div>
                <div>
                    <label htmlFor="sem">
                        {" "}
                        Semester
                        <span style={{ color: "red", ariaHidden: "true" }}>
                            *
                        </span>{" "}
                        :{" "}
                    </label>

                    <Dropdown
                        img={"/program.png"}
                        Onclick={(e) => {
                            if (
                                formdeatils.Semester &&
                                formdeatils.Semeste == e.target.innerText
                            ) {
                                setformdetails((prev) => ({
                                    ...prev,
                                    Semester: null,
                                }));
                            } else {
                                setformdetails((prev) => ({
                                    ...prev,
                                    Semester: e.target.innerText,
                                }));
                            }
                        }}
                        value={formdeatils.Semester ? formdeatils.Semester : ""}
                        list={
                            formdeatils.Branch
                                ? Array.from(
                                      {
                                          length: dbdata[0][
                                              formdeatils.Program
                                          ][formdeatils.Branch],
                                      },
                                      (_, i) => i + 1,
                                  )
                                : []
                        }
                    />
                </div>
                <div>
                    <label htmlFor="Reg">Exam-Type :</label>
                    <Dropdown
                        img={"/education.png"}
                        Onclick={(e) => {
                            if (
                                formdeatils.Examtype &&
                                formdeatils.Examtype == e.target.innerText
                            ) {
                                setformdetails((prev) => ({
                                    ...prev,
                                    Examtype: null,
                                }));
                            } else {
                                setformdetails((prev) => ({
                                    ...prev,
                                    Examtype: e.target.innerText,
                                }));
                            }
                        }}
                        value={formdeatils.Examtype ? formdeatils.Examtype : ""}
                        list={["Regular", "Supply", "Both"]}
                    />
                </div>
                <div>
                    <label htmlFor="Reg">Sem-Type :</label>
                    <Dropdown
                        img={"/programs.png"}
                        Onclick={(e) => {
                            if (
                                formdeatils.Semtype &&
                                formdeatils.Semtype == e.target.innerText
                            ) {
                                setformdetails((prev) => ({
                                    ...prev,
                                    Semtype: null,
                                }));
                            } else {
                                setformdetails((prev) => ({
                                    ...prev,
                                    Semtype: e.target.innerText,
                                }));
                            }
                        }}
                        value={formdeatils.Semtype ? formdeatils.Semtype : ""}
                        list={["Mid", "End", "Not Specified"]}
                    />
                </div>
                <div>
                    <label htmlFor="Month">Exam Month : </label>
                    <Dropdown
                        img={"/month.png"}
                        Onclick={(e) => {
                            if (
                                formdeatils.Month &&
                                formdeatils.Month ==
                                    months.indexOf(e.target.innerText) + 1
                            ) {
                                setformdetails((prev) => ({
                                    ...prev,
                                    Month: null,
                                }));
                            } else {
                                setformdetails((prev) => ({
                                    ...prev,
                                    Month:
                                        months.indexOf(e.target.innerText) + 1,
                                }));
                            }
                        }}
                        value={
                            formdeatils.Month
                                ? `${months[formdeatils.Month - 1]}`
                                : ""
                        }
                        list={months}
                    />
                </div>
                <div>
                    <label htmlFor="year">
                        {" "}
                        Year
                        <span style={{ color: "red", ariaHidden: "true" }}>
                            *
                        </span>{" "}
                        :{" "}
                    </label>

                    <Dropdown
                        img={"/years.png"}
                        Onclick={(e) => {
                            if (
                                formdeatils.Year &&
                                formdeatils.Year == e.target.innerText
                            ) {
                                setformdetails((prev) => ({
                                    ...prev,
                                    Year: null,
                                }));
                            } else {
                                setformdetails((prev) => ({
                                    ...prev,
                                    Year: e.target.innerText,
                                }));
                            }
                        }}
                        value={formdeatils.Year ? formdeatils.Year : ""}
                        list={Array.from(
                            {
                                length: new Date().getFullYear() - 1999,
                            },
                            (_, i) => new Date().getFullYear() - i,
                        )}
                    />
                </div>
                <div className="subb">
                    <label htmlFor="Subject">Subject : </label>
                    <input
                        type="text"
                        name="Subject"
                        className="subbmob"
                        value={formdeatils.Subject ? formdeatils.Subject : ""}
                        onChange={(e) => {
                            setformdetails((prev) => ({
                                ...prev,
                                Subject: e.target.value,
                            }));
                        }}
                    />
                </div>
            </div>

            <div className="r4">
                <input
                    type="file"
                    style={{ display: "none" }}
                    accept="application/pdf"
                    ref={pdfinputref}
                    multiple
                    onChange={pdfinputhandeler}
                />
                <input
                    type="file"
                    style={{ display: "none" }}
                    accept="image/*"
                    ref={imgtopdfref}
                    multiple
                    onChange={imagesinputhandeler}
                />
                {pdfpreviewurl.length == 0 && imgprevurls.length == 0 && (
                    <>
                        <button
                            onClick={() => {
                                imgtopdfref.current?.click();
                            }}
                            className="SelectImagesbtn"
                        >
                            Select Images
                        </button>
                        <span>or</span>
                        <button
                            onClick={() => {
                                pdfinputref.current?.click();
                            }}
                            className="Selectpdfbtn"
                        >
                            Select Pdf
                        </button>
                    </>
                )}
                {imgprevurls.length != 0 && (
                    <button
                        onClick={() => {
                            imgtopdfref.current.click();
                        }}
                    >
                        Add more
                    </button>
                )}

                {(imgprevurls.length != 0 || pdfpreviewurl.length != 0) && (
                    <button
                        className="Selectpdfbtn"
                        style={{
                            marginLeft: "10px",
                            width: "30px",
                            padding: "1px",
                            fontWeight: "bold",
                            textAlign: "center",
                            display:
                                imgprevurls.length != 0 ||
                                pdfpreviewurl.length != 0
                                    ? "inline"
                                    : "none",
                        }}
                        onClick={() => {
                            pdfinputref.current.value = "";
                            setimgprevurls([]);
                            setpdfpreviewurl([]);
                            setmakeitappear("");
                        }}
                    >
                        x
                    </button>
                )}
            </div>

            {imgprevurls.length != 0 && pdfpreviewurl.length == 0 && (
                <div className={`imgholder widthanimation ${makeitappear}`}>
                    {imgprevurls.map((a) => (
                        <div className="Imgwrapperimp" key={a.id}>
                            <img
                                style={{
                                    maxWidth: "100%",
                                    maxHeight: "100%",
                                }}
                                src={a.url}
                                alt="wait"
                            />
                            <span
                                className="Deleteimgbutton"
                                onClick={() => {
                                    URL.revokeObjectURL(a.url);
                                    setimgprevurls((prev) => {
                                        const updatedarr = prev.filter(
                                            (_) => _.id !== a.id,
                                        );
                                        console.log(updatedarr);
                                        return updatedarr;
                                    });
                                }}
                            >
                                x
                            </span>
                        </div>
                    ))}
                </div>
            )}
            {pdfpreviewurl.length != 0 && imgprevurls.length == 0 && (
                <div className="mobileFramediv">
                    <Document
                        className="mobIframe"
                        file={pdfpreviewurl}
                        onLoadSuccess={onDocumentLoadSuccess}
                        loading={<p>Loading PDF...</p>}
                        error={
                            <p>
                                Failed to load PDF. Check the file URL or CORS
                                headers.
                            </p>
                        }
                    >
                        {pdfpagenumber &&
                            Array.from({ length: pdfpagenumber }, (_, idx) => {
                                return (
                                    <Page
                                        className={"Pageee"}
                                        key={`${idx + 1}`}
                                        pageNumber={idx + 1}
                                        scale={1}
                                    ></Page>
                                );
                            })}
                    </Document>
                </div>
            )}
            {/* {pdfpreviewurl.length != 0 &&
                imgprevurls.length == 0 &&
                !mobwidth && (
                    <iframe
                        src={pdfpreviewurl}
                        title="pdf preview"
                        className="Iframe"
                    />
                )} */}
            {(pdfpreviewurl.length != 0 || imgprevurls.length != 0) && (
                <div className="sub">
                    <button
                        onClick={HandelSubmit}
                        disabled={uploading}
                        className="Selectpdfbtn"
                    >
                        Submit
                    </button>
                </div>
            )}

            {uploading && (
                <div className="loading-overlay">
                    <img src="/Lemme Think GIF.gif" alt="" />
                </div>
            )}
        </>
    );
}

export default Uploadfile;

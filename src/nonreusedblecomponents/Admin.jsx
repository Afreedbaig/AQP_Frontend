import helper from "../helper";
import "./Admin.css";
import { useEffect, useRef, useState } from "react";
import Editablediv from "../reuseablecomponents/Editablediv";
import { useAuth } from "../AuthContext";
import { useLocation, useNavigate } from "react-router-dom";
import Baseurl from "../url";
import Navbar from "./navbar";
import Footer from "./Footer";
function Admin() {
    const navigate = useNavigate();
    const { Settoastmessage, user } = useAuth();
    const lastdiv = useRef();
    const [pdfLinks, setPdfLinks] = useState({});
    const [UnapprovedList, SetList] = useState([]);
    const [showframe, Setshowframe] = useState(false);
    const [pdfLoding, SetpdfLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editingWhat, setEditingWhat] = useState(null);
    const [editingLiveValue, setEditingLiveValue] = useState("");
    const [originalValues, setOriginalValues] = useState({});
    const [ShowWhat, setShowWhat] = useState("Pdfs");
    const [Allusers, setAllusers] = useState();
    const getunapprovedpdfs = async () => {
        const unapprovedlist = await helper(`${Baseurl}api/unapprovedpdfs`, {
            method: "GET",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
        });
        if (unapprovedlist) {
            if (unapprovedlist.Errmessage) {
                navigate("/");
            } else {
                SetList(unapprovedlist);
            }
        } else {
            SetList([]);
        }
    };
    const Handelpdfclick = async (clickedPdf) => {
        if (showframe == clickedPdf._id) {
            return Setshowframe("");
        }
        if (
            pdfLinks[clickedPdf._id] &&
            pdfLinks[clickedPdf._id].expiresIn > Date.now()
        ) {
            Setshowframe(clickedPdf._id);
            return;
        }
        const help = await helper(
            `${Baseurl}api/get-pdf-for-preview`,
            {
                method: "POST",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    Filekey: clickedPdf.Filekey,
                }),
            },
            Settoastmessage,
        );
        // const url = await fetch(`${Baseurl}api/get-pdf-for-preview`, {
        //     method: "POST",
        //     credentials: "include",
        //     headers: { "Content-Type": "application/json" },
        //     body: JSON.stringify({
        //         Filekey: clickedPdf.Filekey,
        //     }),
        // });
        // const Url = await url.json();
        // console.log(Url);

        setPdfLinks((prev) => ({ ...prev, [clickedPdf._id]: help }));
        Setshowframe(clickedPdf._id);
    };
    const getAllusers = async () => {
        try {
            const A = await helper(
                `${Baseurl}api/Everyone`,
                { method: "GET", credentials: "include" },
                Settoastmessage,
            );

            if (A.arr) {
                setAllusers(A.arr);
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        if (user == undefined || user == null || user.role != "Admin") {
            navigate("/");
            return;
        }
        if (ShowWhat == "Pdfs") {
            getunapprovedpdfs();
        }
        if (ShowWhat == "Users") {
            getAllusers();
        }
    }, [ShowWhat]);
    const rowprops = {
        editingWhat,
        isEditing,
        setIsEditing,
        setEditingWhat,
        setEditingLiveValue,
        setOriginalValues,
        originalValues,
        SetList,
        editingLiveValue,
    };
    const HandelApproval = async (a) => {
        if (isEditing) return;
        const sendinfotodb = await fetch(`${Baseurl}api/Approve`, {
            method: "PATCH",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...a }),
        });
        if (sendinfotodb.ok) {
            SetList((prev) => {
                const l = [];
                prev.map((b) => {
                    if (a._id != b._id) {
                        l.push(b);
                    }
                });
                return l;
            });
            setOriginalValues((prev) => {
                const { [a._id]: _removed, ...rest } = prev;
                return rest;
            });
        }
    };
    const HandelReject = async (a) => {
        const reject = await fetch(`${Baseurl}api/reject`, {
            method: "DELETE",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ _id: a._id, Filekey: a.Filekey }),
        });
        if (reject.ok) {
            Settoastmessage("Reject Successfullll");
            SetList((prev) => {
                const l = [];
                prev.map((b) => {
                    if (a._id != b._id) {
                        l.append(b);
                    }
                });
                return l;
            });
            setOriginalValues((prev) => {
                const { [a._id]: _removed, ...rest } = prev;
                return rest;
            });
        }
    };
    const width = window.matchMedia("(max-width:600px)").matches;
    return (
        <div className="AdminMain">
            <Navbar />
            <div className="ApprovalsUsers">
                <button
                    onClick={() => {
                        setShowWhat("Pdfs");
                    }}
                >
                    Approvals
                </button>
                <button
                    onClick={() => {
                        setShowWhat("Users");
                    }}
                >
                    Users
                </button>
            </div>
            {ShowWhat == "Pdfs" && (
                <div className="Approvals">
                    {UnapprovedList.length != 0
                        ? UnapprovedList.map((a) => (
                              <div className="oneofapprovals" key={a._id}>
                                  <div
                                      className="showfirst"
                                      onClick={() => {
                                          SetpdfLoading(true);
                                          Handelpdfclick(a);
                                      }}
                                  >
                                      <p>{a.Name}</p>
                                      <div className="approverejectbtns">
                                          <button
                                              onClick={() => HandelApproval(a)}
                                              disabled={isEditing}
                                          >
                                              Approve
                                          </button>
                                          <button
                                              onClick={() => {
                                                  HandelReject(a);
                                              }}
                                          >
                                              Reject
                                          </button>
                                      </div>
                                  </div>
                                  {showframe == a._id ? (
                                      <div className="showsecondd">
                                          <Editablediv
                                              {...rowprops}
                                              a={a}
                                              name="University"
                                          />

                                          <Editablediv
                                              {...rowprops}
                                              a={a}
                                              name="Program"
                                          />

                                          <Editablediv
                                              {...rowprops}
                                              name="Branch"
                                              a={a}
                                          />
                                          <div>
                                              <span>Username : </span>
                                              <span>Affimon</span>
                                          </div>

                                          <Editablediv
                                              {...rowprops}
                                              name="Semester"
                                              a={a}
                                          />
                                          <Editablediv
                                              {...rowprops}
                                              name="Year"
                                              a={a}
                                          />

                                          <Editablediv
                                              {...rowprops}
                                              name="Subject"
                                              a={a}
                                          />
                                          <Editablediv
                                              {...rowprops}
                                              name="Month"
                                              a={a}
                                          />
                                      </div>
                                  ) : null}

                                  {showframe == a._id && !width && (
                                      <iframe
                                          onLoad={() => SetpdfLoading(false)}
                                          style={{ opacity: pdfLoding ? 0 : 1 }}
                                          src={pdfLinks[a._id].url}
                                          title="pdf preview"
                                          className="iiframe"
                                      />
                                  )}
                                  {showframe == a._id && width && (
                                      <div>
                                          Mobile?{" "}
                                          <span
                                              style={{ color: "blue" }}
                                              onClick={() => {
                                                  window.open(
                                                      `${pdfLinks[a._id].url}`,
                                                      "_blank",
                                                      "noopener,noreferrer",
                                                  );
                                              }}
                                          >
                                              Click here to see the pdf
                                          </span>{" "}
                                      </div>
                                  )}
                              </div>
                          ))
                        : null}
                </div>
            )}
            {ShowWhat == "Users" && Allusers && (
                <div className="AdminUsers">
                    {Allusers.map((a) => (
                        <div className="UserCard">
                            <img
                                src={a.Picture}
                                alt=""
                                className="UserAdminimg"
                            />
                            <p>{a.Username}</p>
                            <p>{a.Email}</p>
                            <p>{a.Total}</p>
                            <div>
                                {" "}
                                <button>Remove</button>{" "}
                                <button>Make Admin</button>{" "}
                                <button>Remove Admin</button>{" "}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <Footer />
        </div>
    );
}

export default Admin;

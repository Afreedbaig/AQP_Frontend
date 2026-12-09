import helper from "../helper";
import "./Admin.css";
import { useEffect, useRef, useState } from "react";
import Editablediv from "../reuseablecomponents/Editablediv";
import { useAuth } from "../AuthContext";
import { useNavigate } from "react-router-dom";
import Baseurl from "../url";
function Admin() {
    const navigate = useNavigate();
    const { Settoastmessage, user } = useAuth();
    const lastdiv = useRef();
    const [pdfLinks, setPdfLinks] = useState({});
    const [UnapprovedList, SetList] = useState([]);
    const [showframe, Setshowframe] = useState(false);
    const [showframe1, Setshowframe1] = useState(false);
    const [pdfLoding, SetpdfLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editingWhat, setEditingWhat] = useState(null);
    const [editingLiveValue, setEditingLiveValue] = useState("");
    const [originalValues, setOriginalValues] = useState({});
    const getunapprovedpdfs = async () => {
        const unapprovedlist = await helper(`${Baseurl}api/unapprovedpdfs`, {
            method: "GET",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
        });
        if (unapprovedlist) {
            console.log(unapprovedlist);
            SetList(unapprovedlist);
        } else {
            SetList([]);
        }
    };
    const Handelpdfclick = async (clickedPdf) => {
        if (showframe == true || pdfLinks[clickedPdf._id] != undefined) {
            return Setshowframe1(!showframe1);
        }
        const url = await fetch(`${Baseurl}api/get-pdf-for-preview`, {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                Filekey: clickedPdf.Filekey,
            }),
        });
        const Url = await url.json();
        console.log(Url);
        const id = clickedPdf._id;
        setPdfLinks((prev) => ({ ...prev, [id]: Url }));
        Setshowframe1(!showframe1);
    };
    useEffect(() => {
        if (user == undefined || user == null || user.role != "Admin") {
            navigate("/");
            return;
        }
        getunapprovedpdfs();
    }, []);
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
    return (
        <div className="AdminMain">
            <div className="hihallo">
                <h1>Hi, Affimon</h1>
            </div>
            <div className="ApprovalsUsers">
                <button>Approvals</button>
                <button>Users</button>
            </div>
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
                              {showframe1 ? (
                                  <div className="showsecondd">
                                      <div className="LeftData">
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
                                      </div>
                                      <div className="RightData">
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
                                  </div>
                              ) : null}

                              {showframe1 && (
                                  <iframe
                                      onLoad={() => SetpdfLoading(false)}
                                      style={{ opacity: pdfLoding ? 0 : 1 }}
                                      src={pdfLinks[a._id]}
                                      title="pdf preview"
                                      className="iiframe"
                                  />
                              )}
                          </div>
                      ))
                    : null}
            </div>
        </div>
    );
}

export default Admin;

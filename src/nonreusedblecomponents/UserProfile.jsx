import { useEffect, useRef, useState } from "react";

import { useAuth } from "../AuthContext";
import "./UserProfile.css";
import helper from "../helper";
import { useNavigate } from "react-router-dom";
import Baseurl from "../url";
function UserProfile() {
    const [userUploads, setUserUploads] = useState();
    const navigate = useNavigate();
    const selectProfilePicInputRef = useRef(null);
    const [rank, setrank] = useState();
    const getUserUploads = async () => {
        const res = await helper(`${Baseurl}api/getUserUploads`, {
            method: "GET",
            credentials: "include",
        });
        console.log(res);
        if (res.docs && res.docs.length > 0) {
            setUserUploads(res.docs);
        }
        if (res) {
            setrank(res.rank);
        }
    };
    useEffect(() => {
        getUserUploads();
    }, []);
    const [newProfilePic, setNewProfilePic] = useState();
    const [localProfilePicUrl, setLocalProfilePicUrl] = useState();
    const { logout, user, setUser, Settoastmessage } = useAuth();
    const handelImageInput = (e) => {
        setNewProfilePic(e.target.files?.[0]);
    };
    useEffect(() => {
        if (!newProfilePic) {
            return;
        }
        const url = URL.createObjectURL(newProfilePic);
        setLocalProfilePicUrl(url);
        return () => URL.revokeObjectURL(url);
    }, [newProfilePic]);
    const [showEditProfile, setShowEditProfile] = useState(null);
    const handelProfilePicSave = async () => {
        if (!newProfilePic) {
            return;
        }
        if (!newProfilePic.type.startsWith("image/")) {
            Settoastmessage("Images only");
            setNewProfilePic();
            setLocalProfilePicUrl();
            return;
        }
        if (newProfilePic.size > 1024 * 1024) {
            return Settoastmessage("Max 1MB");
        }
        try {
            const res = await fetch(`${Baseurl}api/updateUserProfilePic`, {
                method: "POST",
                credentials: "include",
                body: newProfilePic,
            });
            const url = await res.json();
            if (res.ok) {
                setUser({
                    ...user,
                    picture: url.url,
                    profilepicchangetime: url.profilepicchangetime,
                });
                localStorage.setItem(
                    "user",
                    JSON.stringify({
                        ...user,
                        picture: url.url,
                        profilepicchangetime: url.profilepicchangetime,
                    }),
                );
            } else {
                Settoastmessage(url.profilepicchangetime);
                localStorage.setItem(
                    "user",
                    JSON.stringify({
                        ...user,
                        profilepicchangetime: url.profilepicchangetime,
                    }),
                );
            }
            setShowEditProfile(false);
        } catch (e) {}
    };
    const [usernameEditing, setUsernameEditing] = useState("");
    const [showEditingBox, setShowEditingBox] = useState(false);
    const handelUsernameSave = async () => {
        if (usernameEditing == user.username) {
            setShowEditingBox(false);
            setUsernameEditing("");
            return;
        }
        if (usernameEditing == "" || usernameEditing.length > 15) {
            return Settoastmessage(
                usernameEditing == ""
                    ? "Username can't be empty"
                    : "Username length can't be more than 14 characters",
            );
        }
        try {
            const db = await fetch(`${Baseurl}api/changeUsername`, {
                method: "POST",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ newname: usernameEditing }),
            });
            const j = await db.json();
            if (db.status == 400) {
                return Settoastmessage(j.Errmessage);
            }
            if (db.ok) {
                localStorage.setItem(
                    "user",
                    JSON.stringify({
                        ...user,
                        username: usernameEditing,
                        usernamechangetime: j.usernamechangetime,
                    }),
                );
                setUser({
                    ...user,
                    username: usernameEditing,
                    sernamechangetime: j.usernamechangetime,
                });
                setShowEditingBox(false);
                setUsernameEditing("");
            }
        } catch (e) {
            console.log(e);
        }
    };
    const [openpdfdesc, setopenpdfdesc] = useState("");
    const [totalNumberOfPapers, setTotalNumberOfPapers] = useState(0);
    const [pageNumber, setPageNumber] = useState(1);
    const handelLogout = async () => {
        logout();
    };
    const handelpencilclick = () => {
        if (
            user &&
            user.profilepicchangetime &&
            user.profilepicchangetime > Date.now()
        ) {
            const remtime = user.profilepicchangetime - Date.now();
            if (Math.floor(remtime / (24 * 60 * 60 * 1000)) > 1) {
                Settoastmessage(
                    `you need to wait ${Math.floor(remtime / (24 * 60 * 60 * 1000))} days to change you profile picture`,
                );
            } else if (Math.floor(remtime / (60 * 60 * 1000)) > 1) {
                Settoastmessage(
                    `please wait ${Math.floor(remtime / (60 * 60 * 1000))} Hours to change your profile pic`,
                );
            } else if (Math.floor(remtime / (60 * 1000)) > 1) {
                Settoastmessage(
                    `please wait ${Math.floor(user.profilepicchangetime - Date.now() / (60 * 1000))} minutes to change your profile picture`,
                );
            }
        } else {
            setShowEditProfile(true);
        }
    };
    const handelusernameedit = () => {
        if (user.usernamechangetime && user.usernamechangetime > Date.now()) {
            const remtime = user.usernamechangetime - Date.now();
            if (Math.floor(remtime / (24 * 60 * 60 * 1000)) > 1) {
                Settoastmessage(
                    `you need to wait ${Math.floor(remtime / (24 * 60 * 60 * 1000))} days to change your Username`,
                );
            } else if (Math.floor(remtime / (60 * 60 * 1000)) > 1) {
                Settoastmessage(
                    `please wait ${Math.floor(remtime / (60 * 60 * 1000))} Hours to change your Username`,
                );
            } else if (Math.floor(remtime / (60 * 1000)) > 1) {
                Settoastmessage(
                    `please wait ${Math.floor(user.profilepicchangetime - Date.now() / (60 * 1000))} minutes to change your Username`,
                );
            }
        } else {
            setUsernameEditing(user.username);
            setShowEditingBox(true);
        }
    };
    return (
        <div className="UserMain">
            <div className="homelogoutbuttons">
                <div className="homedivv">
                    <img src="/home.png" className="homeicon" alt="" />
                    <span
                        style={{ cursor: "pointer", marginRight: "10px" }}
                        onClick={() => {
                            navigate("/");
                        }}
                    >
                        Home
                    </span>
                    <img src="/podium.png" className="leadericon" alt="" />
                    <span
                        style={{ cursor: "pointer", marginRight: "10px" }}
                        onClick={() => {
                            navigate("/leaderboard");
                        }}
                    >
                        Leaderboard
                    </span>
                </div>
                <div className="homediv2" style={{ cursor: "pointer" }}>
                    <img src="/logout.png" className="logoutimg" alt="" />
                    <span onClick={handelLogout}>Logout</span>
                </div>
            </div>
            <div className="UserandUploads">
                <div className="Profile">
                    <div className="profilewrapper">
                        <div className="profilepic">
                            <img
                                src={
                                    user.picture
                                        ? user.picture
                                        : "/public/profile_pic.jpg"
                                }
                                alt=""
                                className="profilepicP"
                            />
                            <div
                                className="pencil"
                                onClick={() => {
                                    handelpencilclick();
                                }}
                            >
                                <img
                                    src="public/pencil.svg"
                                    alt=""
                                    className="pencilP"
                                />
                            </div>
                            <span>Change Avatar</span>
                        </div>
                        {showEditProfile ? (
                            <div className="editProfilePic">
                                <div className="editProfileUserSelect">
                                    <div className="backholder">
                                        <img
                                            onClick={() => {
                                                console.log("clicked");
                                                setShowEditProfile(false);
                                                selectProfilePicInputRef.current.value =
                                                    "";
                                                setLocalProfilePicUrl(null);
                                                setNewProfilePic(null);
                                            }}
                                            src="/remove.png"
                                            alt=""
                                            className="bakcimg"
                                        />
                                    </div>
                                    <div className="currProfile">
                                        <img
                                            src={
                                                localProfilePicUrl
                                                    ? localProfilePicUrl
                                                    : user.picture
                                                      ? user.picture
                                                      : "/default.png"
                                            }
                                            alt=""
                                        />
                                    </div>
                                    <div className="changeProflie">
                                        <input
                                            type="file"
                                            accept="image/png,image/jpeg"
                                            onChange={handelImageInput}
                                            ref={selectProfilePicInputRef}
                                            style={{ display: "none" }}
                                        />
                                        <button
                                            onClick={() => {
                                                if (localProfilePicUrl) {
                                                    selectProfilePicInputRef.current.value =
                                                        "";
                                                    setLocalProfilePicUrl(null);
                                                    setNewProfilePic(null);
                                                    return;
                                                }
                                                selectProfilePicInputRef.current.click();
                                            }}
                                        >
                                            {localProfilePicUrl
                                                ? "cancle"
                                                : "Select image"}
                                        </button>
                                        <button onClick={handelProfilePicSave}>
                                            save
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : null}
                    </div>
                    <div style={{ width: "50%" }}>
                        <div className="nameeditholder">
                            {!showEditingBox ? (
                                <span
                                    style={{
                                        fontSize: "large",
                                        fontWeight: "bold",
                                        display: "block",
                                    }}
                                >
                                    {user.username}
                                </span>
                            ) : (
                                <div>
                                    <input
                                        type="text"
                                        value={usernameEditing}
                                        onChange={(e) =>
                                            setUsernameEditing(e.target.value)
                                        }
                                    />
                                    <button
                                        onClick={() => {
                                            setUsernameEditing("");
                                            setShowEditingBox(false);
                                        }}
                                    >
                                        cancel
                                    </button>
                                    <button onClick={handelUsernameSave}>
                                        save
                                    </button>
                                </div>
                            )}
                            {!showEditingBox && (
                                <button
                                    onClick={() => {
                                        handelusernameedit();
                                    }}
                                    style={{
                                        marginTop: "10px",
                                        padding: "2px 10px",
                                        backgroundColor: "transparent",
                                        borderRadius: "10px",
                                        border: "1px solid black",
                                    }}
                                >
                                    Edit Username
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="profilesecUp">
                        <img src="/uploads.png" className="uploadsimg" alt="" />
                        <span>Total Uploads:</span>
                        <span style={{ fontWeight: "bold", padding: "0 10px" }}>
                            {userUploads ? userUploads.length : "Null :("}
                        </span>
                    </div>

                    <div className="profilethird">
                        <img src="/podium.png" className="leaderrank" alt="" />
                        <span>Rank:</span>
                        <span style={{ fontWeight: "bold", padding: "0 10px" }}>
                            {rank}
                        </span>
                    </div>
                </div>
                <div className="Upload">
                    <div>
                        <h2>Uploads</h2>
                    </div>
                    <div className="NameStatus">
                        <p className="NN">Name</p>
                        <p className="SSS">Status</p>
                    </div>
                    <div
                        style={{
                            width: "100%",
                            overflow: "scroll",
                            maxHeight: "460px",
                        }}
                    >
                        {userUploads &&
                            userUploads.length > 0 &&
                            userUploads.map((a, idx) => {
                                return (
                                    <div className="UploadsCard" key={idx}>
                                        <p className="Fetchedupname">
                                            {" "}
                                            {a.Name}
                                        </p>
                                        <span
                                            className={
                                                a.Status == 0
                                                    ? "Pending"
                                                    : "Approved"
                                            }
                                        >
                                            {a.Status == 0
                                                ? "Pending"
                                                : "Approved"}
                                        </span>
                                    </div>
                                );
                            })}
                        {(!userUploads || userUploads.length == 0) && (
                            <p
                                style={{
                                    textAlign: "center",
                                    padding: "10px",
                                }}
                            >
                                {"seems empty... :( "}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default UserProfile;

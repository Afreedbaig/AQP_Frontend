import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./Home";
import Uploadfile from "./Upload";
import LoginSignup from "./nonreusedblecomponents/LoginSignup";
import { useAuth } from "./AuthContext";
import Toast from "./nonreusedblecomponents/Toast";
import Admin from "./nonreusedblecomponents/Admin";
import { useState } from "react";
import UserProfile from "./nonreusedblecomponents/UserProfile";
import Leaderboard from "./nonreusedblecomponents/Leaderboard";
import Private_policy from "./nonreusedblecomponents/Private_policy";
import Terms from "./nonreusedblecomponents/Terms";
function App() {
    const { user, message, Settoastmessage } = useAuth();
    const [reloadUplaod, setReloadUpload] = useState(0);

    return (
        <>
            <Toast message={message} Onclose={() => Settoastmessage("")} />
            <Routes>
                <Route path="/" element={<Home />}></Route>
                <Route
                    path="/upload"
                    element={
                        <Uploadfile
                            refreshPage={setReloadUpload}
                            key={reloadUplaod}
                        />
                    }
                ></Route>
                <Route path="/login" element={<LoginSignup />} />
                <Route path="/signup" element={<LoginSignup />} />
                <Route path="/Admin" element={<Admin />} />
                <Route path="/Admin/users" element={<Admin />} />
                <Route path="/me" element={<UserProfile />} />
                <Route path="/leaderboard" element={<Leaderboard />} />
                <Route path="/privacy" element={<Private_policy />} />
                <Route path="/terms" element={<Terms />} />
            </Routes>
        </>
    );
}

export default App;

import Navbar from "./nonreusedblecomponents/navbar";
import LatestQps from "./nonreusedblecomponents/latestquestionpapers";
import Searchsection from "./nonreusedblecomponents/Searchsection";
import { useState } from "react";
function Home() {
    return (
        <>
            <Navbar></Navbar>
            <Searchsection />
        </>
    );
}

export default Home;

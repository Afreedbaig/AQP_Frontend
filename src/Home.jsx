import Navbar from "./nonreusedblecomponents/navbar";
import LatestQps from "./nonreusedblecomponents/latestquestionpapers";
import Searchsection from "./nonreusedblecomponents/Searchsection";
import { useState } from "react";
import Footer from "./nonreusedblecomponents/Footer";
function Home() {
    return (
        <>
            <Navbar></Navbar>
            <Searchsection />
            <Footer />
        </>
    );
}

export default Home;

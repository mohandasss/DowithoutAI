import react, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import Herosection from "./Herosection";
import Ourclients from "./Ourclients";
import Manage from "./Manage";
import Unseen from "./Unseen";
import Local from "./Local";


const HomePage = () => {
  
  return (
    <div className="">
      <Navbar/>
      <Herosection/>
      <Ourclients/>
      <Manage/>
      <Unseen/>
      <Local/>
    </div>
  );
};
export default HomePage;

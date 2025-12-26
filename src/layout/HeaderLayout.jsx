import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../Components/Header/index.jsx";

function HeaderLayout(){
    return (
        <>
         <Header/>
         <Outlet/> 
        </>
    )
}
export default HeaderLayout;
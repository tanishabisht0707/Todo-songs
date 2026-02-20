import type { ReactNode } from "react";
import Header from "../components/header";
import Footer from "../components/Footer";

 interface layoutProps {
    children : ReactNode
 } 

 export function Layout({children}:layoutProps){
    return(
        <div className='w-full h-screen bg-black p-4' >
        <Header/>
        {
            children
        }
        <Footer/>
        </div>
    )
 }
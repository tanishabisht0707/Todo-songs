import { GoHomeFill } from "react-icons/go";
import { FiSearch } from "react-icons/fi";
import { BiSolidLike } from "react-icons/bi";
import { NavLink } from "react-router";


function Footer() {
  return (
     <div className="bg-black font-semibold tracking-tight text-gray-400 fixed bottom-0 w-full border-t border-neutral-800 flex justify-around py-3 text-xs">
        <NavLink to='/' className="flex cursor-pointer flex-col items-center ">
         <GoHomeFill className="text-2xl"/>
          Home
        </NavLink>
        <NavLink to='/search=song=?' className="flex cursor-pointer flex-col items-center ">
          <FiSearch className="text-2xl"/>
          Search
        </NavLink>
        <NavLink to='/liked' className="flex cursor-pointer flex-col items-center ">
           <BiSolidLike className="text-2xl"/>
          Liked 
        </NavLink>
      </div>
  )
}

export default Footer

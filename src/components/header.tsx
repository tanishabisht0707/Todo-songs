import { FiSearch } from "react-icons/fi";
import { useAppDispatch } from "../hooks/useAppDisptach";
import { searchSong } from "../pages/Slice";

function Header() {
  const dispatch = useAppDispatch();
  return (
    <div className="w-full ">
      <p className="text-2xl text-white mb-4 font-semibold tracking-tight">
        Search
      </p>
      <div className="w-full text-gray-800 text-sm bg-white rounded-md px-4 py-2 flex items-center gap-2">
        <FiSearch className="text-2xl font-bold" />
        <input
          type="text"
          onChange={(e) => dispatch(searchSong(e.target.value))}
          placeholder="what do you want to listen to? "
          className="text-md w-full font-semibold px-2 border-none outline-none placeholder:text-gray-700 "
        />
      </div>
    </div>
  );
}

export default Header;

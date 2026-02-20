import { NavLink, useLocation, useNavigate, useParams } from "react-router";
import { GoHomeFill } from "react-icons/go";
import { FiSearch } from "react-icons/fi";
import { BiSolidLike } from "react-icons/bi";
import { FaPlay } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { IoArrowBack } from "react-icons/io5";
import { useAppSelector } from "../hooks/useAppSelector";
import { useEffect } from "react";
import { useAppDispatch } from "../hooks/useAppDisptach";
import { AddLikedSong } from "../pages/Slice";

import { FcLike } from "react-icons/fc";

const PlaylistPage = () => {
  const navigate = useNavigate();
 const dispatch = useAppDispatch();
const { path } = useParams();
  const category = path ?? "bollywood";

// useEffect(() => {
//   const category = path ?? "bollywood";
//   dispatch(filtereByCategory(category));
// }, [path, dispatch]);
  const songs = useAppSelector(state => state.songs.all);
  const filteredSongs = songs.filter(
  s => s.category === category
);
useEffect(() => {
  localStorage.setItem("songs", JSON.stringify(songs));
}, [songs]);

  return (
    <div className="min-h-screen bg-black text-white font-sans flex flex-col">
      {/* HERO SECTION */}
      <div className="relative h-80">
        <img
          src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac"
          alt="playlist"
          className="w-full h-full object-cover"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/60 to-black"></div>

        {/* Back Button */}
        <button onClick={() => navigate(-1)} className="absolute top-5  cursor-pointer left-4 bg-black/50 rounded-full p-1">
          <IoArrowBack className="text-3xl" />
        </button>

        {/* Playlist Info */}
        <div className="absolute bottom-6 left-4">
          <h1 className="text-4xl font-bold">Good Vibes</h1>
          <p className="text-sm text-gray-300 mt-2">
            Set it off with these epic anthems. Only good vibes here!
          </p>

          <div className="flex items-center gap-2 mt-3 text-sm text-gray-400">
            <span className="text-green-500 font-semibold">Spotify</span>
            <span>• 3,052,033 likes • 5h 20m</span>
          </div>
        </div>
      </div>

      {/* ACTION BAR */}
      <div className="flex items-center justify-between px-4 py-4">
        <FaRegHeart className="text-xl" />

        <button className="bg-green-500 hover:scale-105 transition-transform duration-200 text-black w-12 h-12 rounded-full text-lg shadow-lg flex items-center justify-center">
          <FaPlay />
        </button>
      </div>

      {/* SONG LIST */}
      <div className="flex-1 px-4 space-y-4">
        {filteredSongs?.map((song, index) => (
          <div key={index}  className="flex items-center justify-between">
            
            <div className="flex items-center gap-3">
              
              <img
                src={song.img}
                alt={song.name}
                className="w-14 h-14 rounded-md object-cover"
              />
              <div>
                <h3 className="text-white font-medium">{song.name}</h3>
                <p className="text-gray-400 text-sm">{song.artist}</p>
              </div>
            </div>

          {
            song.liked ?  <FcLike onClick={() => dispatch(AddLikedSong(song.id))} className="text-xl" /> :  <FaRegHeart onClick={() => {
              dispatch(AddLikedSong(song.id))
              console.log(song)
            }} className="text-xl" />
          }
          </div>
        ))}
      </div>

      <div className="bg-black font-semibold tracking-tight text-gray-400 fixed bottom-0 w-full border-t border-neutral-800 flex justify-around py-3 text-xs">
        <NavLink to="/" className="flex cursor-pointer flex-col items-center ">
          <GoHomeFill className="text-2xl" />
          Home
        </NavLink>
        <NavLink
          to="/search=song=?"
          className="flex cursor-pointer flex-col items-center "
        >
          <FiSearch className="text-2xl" />
          Search
        </NavLink>
        <NavLink
          to="/liked=song=?"
          className="flex cursor-pointer flex-col items-center "
        >
          <BiSolidLike className="text-2xl" />
          Your Library
        </NavLink>
      </div>
    </div>
  );
};

export default PlaylistPage;

import { FaPlay, FaPause, FaForward, FaBackward } from "react-icons/fa";
import { useEffect, useRef, useState } from "react";
import { useAppDispatch } from "../hooks/useAppDispatch";
import { useAppSelector } from "../hooks/useAppSelector";
import { nextSong, prevSong, playPause } from "./Slice";
import { NavLink } from "react-router-dom";

const Songs = () => {
  const dispatch = useAppDispatch();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const { songList, currentIdx, isPlaying } = useAppSelector(
    (state) => state.todo
  );

  const currentSong = songList[currentIdx];

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // ▶️ Sync play / pause
  useEffect(() => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentIdx]);

  // 🔄 Reset progress when song changes
  useEffect(() => {
    setCurrentTime(0);
  }, [currentIdx]);

  // ⏱ Time formatter
  const formatTime = (time: number) => {
    if (!time || isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  // 🎯 Seek handler
  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  return (
    <div className="min-h-screen flex flex-col  
    bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#020617] p-3 ">
  {/* Header */}
    <div className="flex justify-between items-center mb-5">
      <h1 className="text-lg font-semibold text-blue-100">
        Hii 💙
      </h1>
     
    </div>

    {/* Tabs */}
    <div className="flex gap-3 mb-5">
      <NavLink
            className="px-4 py-2 rounded-full text-xs font-medium bg-gray-100 text-gray-500"
            to="/"
          >
            Tasks
          </NavLink>
          <NavLink
            className="px-4 py-2 rounded-full text-xs font-medium bg-gray-100 text-gray-500"
            to="/songs"
          >
            Songs
          </NavLink>
          <NavLink
            className="px-4 py-2 rounded-full text-xs font-medium bg-gray-100 text-gray-500"
            to="/donate"
          >
            Donate
          </NavLink>
    </div>
      <div className="w-full h-full rounded-[36px]
      bg-white/10 backdrop-blur-xl border border-white/10
      shadow-[0_0_60px_rgba(59,130,246,0.25)] p-4">

  
        {/* Album Art */}
        <div className="w-full h-full rounded-[28px]
        bg-gradient-to-br from-[#020617] via-[#020617] to-[#1e3a8a]
        shadow-inner shadow-blue-900/40 overflow-hidden">
          <img
            src={currentSong.img}
            alt="cover"
            className="w-full h-[300px] "
          />
        </div>

        {/* Song Info */}
        <div className="mt-4 text-center">
          <h2 className="text-lg font-semibold text-blue-100">
            {currentSong.name}
          </h2>
          <p className="text-sm text-blue-300/70">
            {currentSong.artist}
          </p>
        </div>

        {/* Seek Bar */}
        <div className="mt-4 px-2">
          <input
            type="range"
            min={0}
            max={duration || 0}
            value={currentTime}
            onChange={handleSeek}
            className="w-full h-1 cursor-pointer border-none outline-none accent-cyan-300"
          />

          <div className="flex justify-between text-xs text-blue-300/70 mt-1">
            <span>{formatTime(currentTime)}</span>
            <span>- {formatTime(duration - currentTime)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center items-center gap-8 mt-6 text-blue-200">
          <FaBackward
            onClick={() => dispatch(prevSong())}
            className="text-xl cursor-pointer opacity-70 hover:opacity-100"
          />

          <button
            onClick={() => dispatch(playPause())}
            className="p-4 rounded-full
            bg-gradient-to-br from-blue-400 to-cyan-300
            text-[#020617] shadow-[0_0_10px_#38bdf8]
            hover:scale-105 transition"
          >
            {isPlaying ? <FaPause /> : <FaPlay />}
          </button>

          <FaForward
            onClick={() => dispatch(nextSong())}
            className="text-xl cursor-pointer opacity-70 hover:opacity-100"
          />
        </div>

        {/* Audio */}
        <audio
          ref={audioRef}
          src={currentSong.song}
          onTimeUpdate={() =>
            setCurrentTime(audioRef.current?.currentTime || 0)
          }
          onLoadedMetadata={() =>
            setDuration(audioRef.current?.duration || 0)
          }
          onEnded={() => dispatch(nextSong())}
        />
      </div>
    </div>
  );
};

export default Songs;

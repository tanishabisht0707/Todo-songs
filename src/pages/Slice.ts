import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import songList from '../song.json'
interface song {
  id: number;
  img : string;
  name: string;
  artist: string;
  liked: boolean;
  category : string
}

interface songTypes {
  all: song[];
  likedSong: song[];
  recentSong: song[];
  searches : string;
}


const savedSongs = localStorage.getItem("songs");

const initialState: songTypes = {
  all: savedSongs ? JSON.parse(savedSongs) : songList,
  likedSong: [],
  recentSong: [],
  searches : "",
};

const songSlice = createSlice({
  name: "songs",
  initialState,
  reducers: {
    allSong : (state,action : PayloadAction<song> ) => {
        state.all.push(action.payload)
    },
    AddLikedSong : (state,action : PayloadAction<number>) => {
        const song = state.all.find((s) => s.id == action.payload );
        if(song){
            song.liked = !song.liked

            // if(song.liked){
            //     state.likedSong.push(song);
            // }
            // else{
            //     state.likedSong = state.likedSong.filter((s) => s.id !== action.payload);
            // }
        }
    },
    searchSong : (state,action : PayloadAction<string>) => {
        state.searches = action.payload;
    }
  },
});


export const {allSong,AddLikedSong,searchSong} = songSlice.actions;
export default songSlice.reducer;
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface todo {
  id: number;
  heading: string;
  message: string;
  bg: string;
}
export interface song {
  id: number;
  img : string;
  name: string;
  artist: string;
  song: string;

}

const songs: song[] = [
  {
    id: 1,
    img : '/dooron.png',
    name: "Dooron Dooron",
    artist: "Paresh Pahuja",
    song: "/Dooron.mp3",
  },
  {
    id: 2,
    img : '/yours.png',
    name: "Wanna Be Yours",
    artist: "Alex Turner",
    song: "/yours.mp3",
  },
  {
    id: 3,
    name: "Perfect",
    img : '/perfect.png',
    artist: "Ed Sheeran",
    song: "/perfect.mp3",
  },
];


interface TodoState {
  list: todo[];
  filterList : todo[];
   songList : song[];
   currentIdx : number;
   isPlaying : boolean;
}
const savedTodos = localStorage.getItem("todos");

const initialState: TodoState = {
  list: savedTodos ? JSON.parse(savedTodos) : [],
  songList : songs,
  currentIdx : 0,
  isPlaying : false,
  filterList: savedTodos ? JSON.parse(savedTodos) : [],
};

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: (
      state,
      action: PayloadAction<{ heading: string; message: string; bg: string }>,
    ) => {
      state.list.push({
        id: Date.now(),
        heading: action.payload.heading,
        message: action.payload.message,
        bg: action.payload.bg || '#b274cb5c',
      });
        state.filterList = state.list
    },
   deleteTodoClicked: (state, action) => {
  state.list = state.list.filter(
    each => each.id !== action.payload.id
  );

  state.filterList = state.filterList.filter(
    each => each.id !== action.payload.id
  );
},

    searchTodo: (state, action) => {
      let keyword = action.payload.trim().toLowerCase();
      if (keyword == "") {
        state.filterList = state.list
      } else {
       state.filterList =  state.list.filter(
          (each) =>
            each.heading.toLocaleLowerCase().includes(keyword )|| each.message.toLocaleLowerCase().includes(keyword)
        );
      }
    },
   //  songs play
   playPause : (state) => {
      state.isPlaying = !state.isPlaying;
   },
   nextSong : (state) => {
      state.currentIdx =
        (state.currentIdx + 1) % state.songList.length;
      state.isPlaying = true;
   },
    prevSong: (state) => {
      state.currentIdx =
        state.currentIdx === 0
          ? state.songList.length - 1
          : state.currentIdx - 1;
      state.isPlaying = true;
    },
  },
});


export const { addTodo, deleteTodoClicked,searchTodo,playPause,nextSong,prevSong } = todoSlice.actions;
export default todoSlice.reducer;


import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import { Layout } from './pages/Layout'
import Home from './pages/Home'
import PlaylistPage from './components/PlaylistPage'
import { Provider } from 'react-redux'
import { store } from './store/store'
import LikedSongs from './pages/LikedSongs'
import PlaySongs from './pages/PlaySong'

function App() {

  return (
    <>
    <Provider store={store}>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={
        <Layout>
          <Home/>
        </Layout>
      }/>
      <Route path='/:path' element={
         <PlaylistPage/>
      }/>
      <Route path='/liked' element={
         <LikedSongs/>
      }/>
      <Route path='/playsong' element={
         <PlaySongs/>
      }/>
    </Routes>
    </BrowserRouter>
      </Provider>
    </>
  )
}

export default App

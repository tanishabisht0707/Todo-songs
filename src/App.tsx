
import './index.css'
import Dashboard from './features/Dashboard'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './app/store'
import Songs from './features/Songs'
import PaytmScanner from './features/qr'

function App() {

  return (
    <>
    <Provider store={store}>
     <BrowserRouter>
     <Routes>
      <Route path='/' element={<Dashboard/>} />
      <Route path='/songs' element={<Songs/> } />
      <Route path='/donate' element={<PaytmScanner/> } />
     </Routes>
     </BrowserRouter>
     </Provider>
    </>
  )
}

export default App

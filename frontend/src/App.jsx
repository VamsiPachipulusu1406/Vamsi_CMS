import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Home2 from './pages/Home2'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Error from './pages/Error'
import Favorites from './pages/Favorites'
import Profile from './pages/Profile'
import Chatbot from './pages/Chatbot'
import Lay1 from './pages/lay1'
import Lay2 from './pages/Lay2'
import Translator from './components/Translator'

const App = () => {
  return (
    <div>
      
      <Routes>
        <Route path="/" element={<Home2 />} />
        <Route path = "/login" element = {<Login />}/>
        
        <Route path = "/register" element = {<Signup />}/>
        <Route path = "/chatbot" element = {<Chatbot />}/>
        <Route path = "/lay1" element = {<Lay1 />}/>
        <Route path = "/lay2" element = {<Lay2 />}/>

        <Route path = "/profile" element = {<Profile />}/>
        <Route path = "/favourites" element = {<Favorites />}/>
        <Route path = "/translator" element = {<Translator />}/>
        
        <Route path = "*" element = {<Error />} />
      </Routes>
    </div>
  )
}

export default App

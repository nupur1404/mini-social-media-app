import { Moon, Sun } from 'lucide-react'
import React, { useState } from 'react'
import Login from './components/Login'
import Signup from './components/Signup'
import './App.css'
import Post from './components/Post'
import data from './Userdata'

const App = () => {
  const [theme,settheme] = useState('light')
  const [isloggedin,setisloggedin] = useState(true)
  return (
    <div>
            <div className="bg-white shadow-md px-8 py-4 flex justify-between items-center border-b border-pink-100">
        
        <h1 className="text-3xl font-bold text-pink-600">
          TalkGram
        </h1>

        <div className="flex items-center gap-4">

          {isloggedin ? <Login /> : <Signup />}
          <button
            onClick={()=> setisloggedin(isloggedin ? false : true)}
            className="bg-pink-500 text-white px-5 py-2 rounded-lg font-medium hover:bg-pink-600 transition"
          >
            {isloggedin ? "Login" : "Signup" }
          </button>

          <button
            onClick={()=> settheme(theme==='light' ? 'dark' : 'light')}
            className="px-4 py-2 rounded-lg font-medium bg-pink-100 text-pink-700 hover:bg-pink-200 transition"
          >
            {
              theme==='light' ? 
              <>Switch to Dark <Moon size={18} /></>
              :
              <>Switch to Light <Sun size={18} /></>
            }
          </button>

        </div>
      </div>

      <div className="bg-pink-50 min-h-screen py-8">
        <div className="flex flex-col items-center">
          {data.map(function(elem){
            return (
              <Post
                key={elem.id}
                username={elem.username}
                image={elem.postImage}
                caption={elem.caption}
                profilePic={elem.profilePic}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default App

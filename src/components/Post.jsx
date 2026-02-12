import { Heart, MessageCircle } from 'lucide-react'
import React from 'react'

const Post = (props) => {
  return (
    <div className="bg-pink-100 p-6 rounded-2xl w-[320px] mx-auto mb-8 shadow-lg">
      
      {/* Username */}
      <h3 className="font-semibold text-pink-800 text-lg mb-4 text-center">
        {props.username}
      </h3>

      {/* Image Container */}
      <div className='img-container'>
        <img
          src={props.image}
          alt="post"
          className="block w-full h-full object-cover"
        />
      </div>

      {/* Icons */}
      <div className="flex gap-4 mt-4 text-pink-700">
        <Heart className="cursor-pointer hover:scale-110 transition" />
        <MessageCircle className="cursor-pointer hover:scale-110 transition" />
      </div>

      {/* Caption */}
      <p className="text-gray-700 text-sm mt-2">
        {props.caption}
      </p>

    </div>
  )
}

export default Post
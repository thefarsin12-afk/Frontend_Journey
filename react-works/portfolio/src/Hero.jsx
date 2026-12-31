import React from 'react'

import profilepicture from "./assets/profile.jpg"

function Hero() {
  return (
    <div className='container'>

        <h1 className='name'>Alex Smith</h1>

        <img className='image' src={profilepicture} alt="" />
      
    </div>
  )
}

export default Hero

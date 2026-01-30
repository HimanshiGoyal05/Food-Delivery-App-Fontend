import React from 'react'
import { assets } from '../../assets/assets'

const AppDownload = () => {
  return (
    <div className='m-auto mt-25 text-[max(3vw,20px)] text-center font-medium' id='app-download'>
      <p>For better experience Download <br/> Tomato App</p>
      <div className="flex justify-center gap-2.5 mt-10">
        <img src={assets.play_store} alt="" className='w-[max(30vw, 120px)] max-w-45 cursor-pointer hover:scale-104'/>
        <img src={assets.app_store} alt="" className='w-[max(30vw, 120px)] max-w-45 cursor-pointer hover:scale-104'/>
      </div>
    </div>
  )
}

export default AppDownload

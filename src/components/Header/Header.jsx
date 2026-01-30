import React from 'react'
import './Header.css'

const Header = () => {
  console.log("HEADER RENDERED");

  return (
    <div className="header h-[34vw] my-7.5 mx-auto relative bg-[url('/header_img.png')] bg-no-repeat bg-contain">
      <div className="header-contents absolute flex flex-col items-start gap-[1.5vw] max-w-[50%] bottom-[10%] left-[6vw] animate-[fadeIn_3s_ease-in-out_forwards]">
        <h2 className='text-[max(4.5vw,22px)] font-medium text-white'>Order your favourite food here</h2>
        <p className='text-white font-[1vw]'>Choose from a diverse menu featuring a delectable array of dishes crafted with the finest ingredients and culinary expertise. Be ready to satisfy your cravings and elevate your dining experience, one delicious meal at a time.</p>
        <a href='#explore-menu' className='cursor-pointer rounded-4xl border-none border-b-blue-950 font-medium py-[1vw] px-[2.3vw] bg-white font-[max(1vw, 13px)] active:scale-95'>View Menu</a>
      </div>
    </div> 
  )
}

export default Header

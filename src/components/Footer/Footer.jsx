import React from 'react'
import { assets } from '../../assets/assets'
import './Footer.css'

const Footer = () => {
  return (
    <div id='footer' className='footer text-amber-50 bg-gray-800 flex flex-col items-center gap-5 px-[8vw] py-12.5 mt-14'>
       <div className='footer-content w-full grid grid-cols-[2fr_1fr_1fr] gap-20'>
        <div className='footer-content-left flex flex-col items-start gap-5'>
            <img src={assets.logo} alt="" />
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores sequi culpa nulla corrupti necessitatibus id beatae quam ad. Aliquid mollitia eos aut cupiditate non aliquam quis quasi accusantium quisquam ad?</p>
            <div className='flex gap-2'>
                <img src={assets.facebook_icon} alt="" />
                <img src={assets.twitter_icon} alt="" />
                <img src={assets.linkedin_icon} alt="" />
            </div>
        </div>
        <div className='footer-content-center flex flex-col items-start gap-5'>
            <h2 className='text-white text-xl font-medium'>COMPANY</h2>
            <ul>
                <li className='cursor-pointer'>Home</li>
                <li className='cursor-pointer'>About us</li>
                <li className='cursor-pointer'>Delivery</li>
                <li className='cursor-pointer'>Privacy Policy</li>
            </ul>
        </div>
        <div className='footer-content-right flex flex-col items-start gap-5'>
            <h2 className='text-white text-xl font-medium'>GET IN TOUCH</h2>
            <ul>
                <li className='cursor-pointer'>+1-222-333-4444</li>
                <li className='cursor-pointer'>contact@tomato.com</li>
            </ul>
        </div>
       </div>
       <p className='footer-copyright'>Copyright 2026 &copy; Tomato.com - All Rights Reserved.</p>
    </div>
  )
}

export default Footer

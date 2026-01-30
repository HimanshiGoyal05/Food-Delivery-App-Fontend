import React, {useState, useContext} from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';

const Navbar = ({setShowLogin}) => {

  const [menu, setMenu] = useState("Home");
  const {getTotalCartAmount} = useContext(StoreContext)

  return (
    <div className='navbar my-5 py-5 flex justify-between items-center'>
      <Link to='/'><img src={assets.logo} alt="" className=' logo w-[150px] cursor-pointer' /></Link>
      <ul className='navbar-menu flex list-none gap-20 text-indigo-700 text-l'>
        <Link to='/'
        className={`cursor-pointer ${menu==='Home' ? 'pb-0.5 border-b-2 border-indigo-700':''}`} 
        onClick={()=>{
          setMenu("Home")
        }}>Home</Link>
        <a href='#explore-menu' 
        className={`cursor-pointer ${menu==='Menu' ? 'pb-0.5 border-b-2 border-indigo-700':''}`}
        onClick={()=>{
          setMenu("Menu")
        }}>Menu</a>
        <a href='#app-download' 
        className={`cursor-pointer ${menu==='Mobile-app' ? 'pb-0.5 border-b-2 border-indigo-700':''}`}
        onClick={()=>{
          setMenu("Mobile-app")
        }}>Mobile-app</a>
        <a href='#footer'
        className={`cursor-pointer ${menu==='Contact Us' ? 'pb-0.5 border-b-2 border-indigo-700':''}`}
        onClick={()=>{
          setMenu("Contact Us")
        }}>Contact Us</a>
      </ul>
      <div className='navbar-right flex items-center gap-10 '>
        
        <div className='relative'>
          <Link to='/cart'><img src={assets.basket_icon} alt="" className='cursor-pointer'/></Link>
          <div className={getTotalCartAmount()?'absolute min-w-2.5 min-h-2.5 bg-[tomato] rounded-[5px] -top-2 -right-2':''}></div>
        </div>
        <button 
        onClick={()=>{
          setShowLogin(true)
        }}
        className='bg-none text-l text-indigo-700 border border-[tomato] py-2.5 px-7.5 cursor-pointer rounded-[50px] transition-all duration-300 hover:bg-orange-300 active:scale-95'>Sign in</button>
      </div>
    </div>
  )
}

export default Navbar

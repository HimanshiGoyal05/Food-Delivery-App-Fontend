import React from 'react'
import './ExploreMenu.css'
import { menu_list } from '../../assets/assets'

const ExploreMenu = ({category, setCategory}) => {
  return (
    <div className='explore-menu flex flex-col' id='explore-menu'>
      <h1 className='text-[max(3vw,10px)] font-medium text-red-950'>Explore our menu</h1>
      <p className='explore-menu-text max-w-[60%] text-red-900 mb-3'>Choose from a diverse menu featuring a delectable array of dishes. Our mission is to satisfy your cravings and elevate your dining experience, one delicious meal at a time.</p>
      <div className="explore-menu-list flex justify-between items-center gap-7.5 text-center mx-5 overflow-x-scroll [&::-webkit-scrollbar]:hidden">
        {menu_list.map((item, index)=>{
            return (
                <div onClick={()=>{
                  setCategory(prev=>prev===item.menu_name?"All":item.menu_name)
                }} key={index} className='menu-items'>
                    <img src={item.menu_image} alt=""  className={category===item.menu_name?"active":""}/>
                    <p className='pt-2.5 text-red-950 text-[max(1.2vw,16px)] cursor-pointer mt-5'>{item.menu_name}</p>
                </div>
            )
        })}
      </div>
      <hr className='h-0.5 bg-gray-500 border-none my-2.5' />
    </div>
  )
}

export default ExploreMenu

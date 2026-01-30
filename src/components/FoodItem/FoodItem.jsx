import { useContext } from 'react'
import React from 'react'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'

const FoodItem = ({id, name, price, description, image}) => {

  const {cartItems, addToCart, removeFromCart} = useContext(StoreContext);

  return (
    <div className='w-full rounded-[15px] shadow-gray-600 shadow-sm transition-all duration-300 animate-[fadeIn_3s_ease-in-out_forwards]'>
      <div className='relative'>
        <img src={image} alt="" className='w-full rounded-t-[15px]' />
        {!cartItems[id]
          ?<img 
          onClick={()=>{
            addToCart(id)
          }} 
          className='w-8.75 absolute bottom-3.75 right-3.75 cursor-pointer rounded-[50%]'
          src={assets.add_icon_white} alt="" />
          :<div className='absolute bottom-3.75 right-3.75 flex items-center gap-2.5 p-0.75 rounded-[50px] bg-white h-10'>
            <img onClick={()=>{
              removeFromCart(id)
            }}
            className='w-7.5 cursor-pointer'
            src={assets.remove_icon_red} alt="" />
            <p>{cartItems[id]}</p>
            <img onClick={()=>{
              addToCart(id)
            }}
            className='w-7.5 cursor-pointer'
            src={assets.add_icon_green} alt="" />
          </div>
          
        }
      </div>
      <div className='px-2.5'>
        <div className='flex justify-between items-center py-4'>
            <p className='text-[20px] font-medium'>{name}</p>
            <img src={assets.rating_starts} alt="" className='w-17.5'/>
        </div>
        <p className='text-gray-600 text-[12px] pb-4'>{description}</p>
        <p className='text-[tomato] text-[22px] font-medium pb-2'>${price}</p>
      </div>
    </div>
  )
}

export default FoodItem

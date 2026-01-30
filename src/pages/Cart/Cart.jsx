import React, { useContext } from "react";
import "./Cart.css";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cartItems, food_list, removeFromCart, getTotalCartAmount } =
    useContext(StoreContext);

  const navigate = useNavigate();

  return (
    <div className="cart mt-25">
      <div className="cart-items">
        <div className="cart-items-title grid grid-cols-[1fr_1.5fr_1fr_1fr_1fr_0.5fr] items-center text-gray-500 text-[max(1vw,12px)] font-medium">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr className="h-px" />
        {food_list.map((item, index) => {
          if (cartItems[item._id] > 0) {
            return (
              <div>
                <div className="cart-items-title cart-items-item grid grid-cols-[1fr_1.5fr_1fr_1fr_1fr_0.5fr] items-center text-grey-700 text-[max(1vw,12px)] my-2.5">
                  <img src={item.image} alt="" className="w-12.5" />
                  <p>{item.name}</p>
                  <p>${item.price}</p>
                  <p>{cartItems[item._id]}</p>
                  <p>${item.price * cartItems[item._id]}</p>
                  <p
                    onClick={() => {
                      removeFromCart(item._id);
                    }}
                    className="cross cursor-pointer bg-red-600 text-white w-5 h-5 rounded-[5px] font-medium flex justify-center items-center"
                  >
                    x
                  </p>
                </div>
                <hr className="h-px bg-gray-500 border-none" />
              </div>
            );
          }
        })}
      </div>
      <div className="cart-bottom mt-20 flex justify-between gap-[max(12vw,20px)]">
        <div className="cart-total flex-1 flex flex-col gap-5">
          <h2 className="font-medium text-xl">Cart Total</h2>
          <div>
            <div className="cart-total-details flex justify-between text-gray-700">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr className="my-2.5 text-gray-500" />
            <div className="cart-total-details flex justify-between text-gray-700">
              <p>Delivery Fee</p>
              <p>${getTotalCartAmount()===0?0:2}</p>
            </div>
            <hr className="my-2.5 text-gray-500" />
            <div className="cart-total-details flex justify-between text-gray-700">
              <b>Total</b>
              <b>${getTotalCartAmount()===0?0:getTotalCartAmount() + 2}</b>
            </div>
          </div>
          <button
            className="text-white bg-[tomato] w-[max(15vw,200px)] py-3 cursor-pointer rounded-sm active:scale-95"
            onClick={() => {
              navigate("/order");
            }}
          >
            PROCEED TO CHECKOUT
          </button>
        </div>
        <div className="cart-promocode flex-1">
          <div>
            <p className="text-grey-700">
              If you have a promo code, Enter it here
            </p>
            <div className="cart-promocode-input mt-2.5 flex justify-between items-center bg-gray-100 rounded-sm">
              <input
                type="text"
                placeholder="promo code"
                className="outline-none bg-transparent pl-2.5"
              />
              <button className="w-[max(10vw,150px)] py-3 px-1.25 bg-black text-white rounded-sm cursor-pointer active:scale-95">
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

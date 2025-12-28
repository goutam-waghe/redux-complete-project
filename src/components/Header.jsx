import React from 'react'
import { useSelector } from 'react-redux'

const Header = () => {
    const cart = useSelector(state => state.cart)
    console.log(cart)
    
  return (
    <div className='flex bg-blue-500 justify-between items-center px-10 py-5 '>
        <h2 className='text-2xl text-white'>Shopy.</h2>
        <div className='flex gap-10 text-white items-center '>
            <div>total Ammount: 0</div>
            <div>Cart - {cart.length}</div>
        </div>
    </div>
  )
}

export default Header
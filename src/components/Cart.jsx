import React from 'react';
import { toast } from 'react-toastify';

const Cart = ({ carts, setCarts }) => {
    const totalPrice = carts.reduce((sum, item) => sum + item.price, 0);

    const handlePayment = () => {
        setCarts([]);
        toast.success('Items checked out! Wait for delivery!');
    }

    const handleDelete = (item) => {
        const filteredArray = carts.filter(c => c.id !== item.id);
        setCarts(filteredArray);
        
        toast.error('Your item was deleted!');
    }

    return (
        <div className='p-10 max-w-[80%] mx-auto'>
            <h1 className='text-2xl font-bold'>Your Cart</h1>

            {
                carts.length === 0 ? <p className='text-center mt-5 text-xl'>Your cart is empty.</p> 
                :
                <>
                <div className='space-y-5 mt-4'>
                {
                    carts.map(item => 
                        <div key={item.id} className='flex items-center justify-between border border-pink-700 rounded-xl p-5 bg-zinc-50'>
                            <div className='flex items-center gap-4'>
                                <img className='h-20 w-20 object-contain' src={item.image} alt={item.title} />
                                <div>
                                    <h2 className='font-bold text-xl'>{item.title}</h2>
                                    <p>{item.description}</p>
                                </div>
                            </div>

                            <div className='flex items-center gap-4'>
                                <div className='flex flex-col items-center'>
                                    <h2 className='font-bold text-xl'>${item.price}</h2>
                                    <p>per month</p>
                                </div>

                                <button onClick={() => handleDelete(item)} className='btn border-none hover:text-red-500 hover:bg-transparent text-xl'>x</button>
                            </div>
                        </div>
                    )
                }
            </div>
                </> 
            }

            

            <div className='flex justify-between bg-black text-white p-5 mt-10 rounded-xl font-bold text-3xl'>
                <h2>Total</h2>
                <p className='text-red-400'>${totalPrice}</p>
            </div>

            <button onClick={handlePayment} className='btn p-7 bg-red-600 hover:bg-red-500 rounded-xl text-white font-bold text-2xl w-full mt-5'>Proceed to Checkout</button>
        </div>
    );
};

export default Cart;
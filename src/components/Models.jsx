import React, { use } from 'react';
import ModelCard from './ModelCard';

const Models = ({ modelPromise, carts, setCarts }) => {
    const models = use(modelPromise);
    
    return (
        <div className='py-20'>
            <div className='text-center'>
                <h2 className='text-5xl font-bold pb-2'>Choose Your AI Model</h2>
                <p>One subscription gives you access to all frontier AI models</p>
            </div>

            <div className='max-w-[80%] mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10'>
                {models.map(model => 
                    <ModelCard key={model.id} model={model} carts={carts} setCarts={setCarts}/>
                )}
            </div>
        </div>
    );
};

export default Models;
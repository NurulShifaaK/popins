


import React from 'react'

import product1 from "../../assets/homeproduct/product1.mp4"
import product2 from "../../assets/homeproduct/product2.mp4"
import product3 from "../../assets/homeproduct/product3.mp4"
import product4 from "../../assets/homeproduct/product4.mp4"
import product5 from "../../assets/homeproduct/product5.mp4"
import product7 from "../../assets/homeproduct/product7.mp4"
import product6 from "../../assets/homeproduct/product6.mp4"

const Homeproduct = () => {
  return (
   <div className='flex'>
   
    <div className='space-y-1'>
      <div className='flex gap-0.5'>
    <video
    className="w-[100px] h-[150px] rounded md:w-[200px] object-cover"
    src={product2}
    autoPlay     
    loop        
    muted 
    playsInline />
    <video
    className="w-[100px] h-[150px] rounded md:w-[200px] object-cover"
    src={product3}
    autoPlay     
    loop        
    muted 
    playsInline/>
    <video
    className="w-[100px] h-[150px] rounded md:w-[200px] object-cover"
    src={product4}
    autoPlay     
    loop        
    muted 
    playsInline />
      </div>
      <div>
         <video
    className="w-[305px] h-[120px] rounded md:w-[602px] md:h-[220px] object-cover"
    src={product4}
    autoPlay     
    loop        
    muted 
    playsInline  
  />
      </div>
      </div>
    
      <div>
      <video
    className="w-[150px] h-[272px] rounded md:w-[302px] md:h-[375px] object-cover"
    src={product5}
    autoPlay     
    loop        
    muted 
    playsInline  
  />
      </div>
      <div className='md:space-y-0.5 space-y-0.5'>
              <video
    className="w-[150px] h-[138px] rounded md:w-[360px] md:h-[187px] object-cover"
    src={product7}
    autoPlay     
    loop        
    muted 
    playsInline  
  />
                <video
    className="w-[150px] h-[133px] rounded md:w-[360px] md:h-[187px] object-cover"
    src={product6}
    autoPlay     
    loop        
    muted 
    playsInline  
  />
      </div>
    </div>
   
  )
}

export default Homeproduct
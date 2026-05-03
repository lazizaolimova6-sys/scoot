import React from 'react'
import tabiat from '../images/images/tabiat.svg'
import '../styles/sora.css'

export default function Sora() {
  return (
    <section className='uzum'>
        <div className="matin">
            <div className="container">
            <div className="orab_yur">
                <div className="rasimcham">
                    <img src={tabiat} alt="" />
                </div>
               <div className="textcha">
                <h2>Coming to a city near you</h2>
                <p>Scoot is available in 4 major cities so far. We’re expanding rapidly, so be sure to let us know if you want to see us in your hometown. We’re aiming to let our scooters loose on 23 cities over the coming year.</p>
                <button>Learn More</button>

               </div>
    
            </div>
        </div>

        </div>
        
    </section>
  )
}

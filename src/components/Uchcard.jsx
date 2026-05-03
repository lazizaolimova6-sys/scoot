import React from 'react'
import kiz from '../images/images/kiz.svg'
import '../styles/uchcard.css'
export default function Uchcard() {
  return (
    <section className='hon33'>
        <div className="honchik">
            <div className="container">
                <div className="yozuv2">
                     <div className="yozuvm">
                    <h2>Easy to use
riding telemetry</h2>
                    <p>The Scoot app is available with riding telemetry. This means it can show you your average speed, how long you've been using the scooter, your traveling distance, and many more things all in an easy to use app.</p>
                    <button>Learn More</button>
                </div>
                <div className="img">
                    <img src={kiz} alt="" />
                </div>

                </div>
               
            </div>
        </div>
    </section>
  )
}

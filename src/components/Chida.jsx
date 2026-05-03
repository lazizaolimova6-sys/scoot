import React from 'react'
import odam from '../images/images/sarqt.svg'
import Chidacard from '../components/Chidacard' 
import '../styles/chida.css'
export default function Chida() {
  return (
    <section className='uchoq'>
          <div className="container">
        <div className="sora3">
            <Chidacard img={odam} text={"Locate with app"} ptext={"Use the app to find the nearest scooter to you. We are continuously placing scooters in the areas with most demand, so one should never be too far away. "}/>
             <Chidacard img={odam} text={"Pick your scooter"} ptext={"We show the most important info for the scooters closest to you. So you know how much charge they have left and can see roughly how much it will cost."}/>
              <Chidacard img={odam} text={"Enjoy the ride"} ptext={"Scan the QR code and the bike will unlock. Retract the cable lock, put on a helmet, and you’re off! Always lock bikes away from walkways and accessibility ramps. "}/>
        </div>
      </div>
   
    

       </section>
  )
}

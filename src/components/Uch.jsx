import React from 'react'
import '../styles/uch.css'

import rasim from '../images/images/matak.jpg'

function Uch() {
  return (
    <section className='chida'>

      <div className="container">
        <div className="rasim" style={{ backgroundImage: `url('${rasim}')` }}>
          <div className="rasim_ichida">
            <h1>Scooter sharing made simple</h1>
            <p>Scoot takes the hassle out of urban mobility. Our bikes are placed in convenient locations in each of our cities. Use our app to locate the nearest bike, unlock it with a tap, and you’re away!</p>
            <button>Get Scootin</button>
          </div>

        </div>

      </div>


    </section>




  )
}

export default Uch

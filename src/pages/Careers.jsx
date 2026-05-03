import React from 'react'
import songi from '../images/images/songi.svg'
import '../styles/careers.css'
import xarita from '../images/images/xarita.svg'

function Careers() {
  return (
    <section>
      <div className="container">
        <div className="daraxt">
          <img src={songi} alt="" />
        </div>
      </div>
      <section>
        <div className="container">
          <div className="gilos">
            <img src={xarita} alt="" />
          </div>
        </div>
      </section>
      <section>
        <div className="container">
          <div className="qovun">
            <h2>Your city not listed?</h2>
            <p>If you’d like to see Scoot in your hometown, be sure to let us know. We track requests and plan launches based on demand. Feel free to message us by clicking the link or messaging us on social.</p>
            <button>Message Us</button>
          </div>
        </div>
      </section>
    </section>
  )
}

export default Careers

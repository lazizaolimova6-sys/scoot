import React from 'react'
import glo from '../images/images/Group 28.svg'
import o from '../images/images/o.svg'
import mase from '../images/images/maska.png'
import '../styles/footer.css'
import salom from '../images/images/salom.svg'
import logo from '../images/images/logatif.svg'


function Footer() {
  return (
    <section className='mama'>
      <div className="container">
        <div className="mantlarcha" style={{ backgroundImage: `url('${mase}')` }}>
          <div className="orap">
                      <div className="matin99">
             <h2>Sign up and Scoot off today</h2>
          

          </div>
          <div className="imglar">
           <img src={glo} alt="" />
            <img src={o} alt="" />

          </div>


         
            
          </div>
<div className="ff">
  <div className="yoz">
    <img src={salom} alt="" />
    <ul className='noaz'>
      <li>About</li>
      <li>Location</li>
      <li>Careers</li>
    </ul>
    <img src={logo} alt="" />

  </div>


        </div>
        </div>
        
      </div>
    </section>
  )
}

export default Footer

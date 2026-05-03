import React from 'react'
import '../styles/locations.css'
import sayt from '../images/images/sayt.svg'
import bola from '../images/images/bola.png'
import tel from '../images/images/telcha.svg'
import ishchi from '../images/images/ishchi2.svg'
import odamlar from '../images/images/odamlar.svg'
function Locations() {
  return (
    <section>
      <div className="container">
         <div className="ormon">
          <img src={sayt} alt="" />
       
        </div>

      </div>
       
        <section>
          <div className="container">
            <div className="qora">
              <div className="qora5">
                <h2>Care to join our mission?</h2>
                <p>We’re always looking for ambitious individuals to help us on our journey. If you’re passionate about our mission to provide clean, accessible transport to improve urban living we want to hear from you!</p>
                <button>Say Hello</button>
              </div>
              <div className="oq6">
                <img src={bola} alt="" />
              </div>

        
            </div>
          </div>
        </section>
        <section>
          <div className="container">
            <div className="hepy">
              <h2>Why join us?</h2>
            </div>
            <div className="umar">
      
      <div className="charos2">
        <img src={tel} alt="" />
        <h2>Our tech</h2>
        <p>We’re using cutting edge technology to drive accessible urban transportation forward. Our fully electric scooters are a joy to ride!</p>
      </div>
      <div className="uzum2">
        <img src={ishchi} alt="" />
        <h2>Our integrity</h2>
        <p>We are fully committed to deliver a great yet safe, sustainable micro-mobility experience in every city we serve.</p>
      </div>
      <div className="uzum0">
        <img src={odamlar} alt="" />
        <h2>Our community</h2>
        <p>We support every community we serve. All workers are paid a living wage based on their location and are Scoot employees.</p>
      </div>
    </div>
          </div>
        </section>
        <section>
          <div className="container">
            <div className="polo">
              <div className="polo1">
                <div className="sora55">
                   <h1>General Manager</h1>
                <h2>Yokohama, Japan</h2>

                </div>
                <div className="buton">
                  <button>Apply</button>
                </div>
               
              </div>
              <div className="polo1">
                <div className="sora55">
                   <h1>General Manager</h1>
                <h2>Jakarta, Indonesia</h2>

                </div>
                <div className="buton">
                  <button>Apply</button>
                </div>
               
              </div>
              <div className="polo1">
                <div className="sora55">
                   <h1 className='nazo99'>Blog Content Copywriter</h1>
                <h2>New York, United States</h2>

                </div>
                <div className="buton">
                  <button>Apply</button>
                </div>
               
              </div>
              <div className="polo1">
                <div className="sora55">
                   <h1>Graphic Designer</h1>
                <h2>New York, United States</h2>

                </div>
                <div className="buton">
                  <button>Apply</button>
                </div>
               
              </div>
              <div className="polo1">
                <div className="sora55">
                   <h1>Fleet Supervisor</h1>
                <h2>Jakarta, Indonesia</h2>

                </div>
                <div className="buton">
                  <button>Apply</button>
                </div>
               
              </div>
              <div className="polo1">
                <div className="sora55">
                   <h1>UX Analyst</h1>
                <h2>London, United Kingdom</h2>

                </div>
                <div className="buton">
                  <button>Apply</button>
                </div>
               
              </div>
            </div>
          </div>
        </section>
      

    </section>
  )
}

export default Locations

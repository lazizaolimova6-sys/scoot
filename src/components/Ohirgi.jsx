import React from 'react'
import qol from '../images/images/qol.svg'
import '../styles/ohirgi.css'
export default function Ohirgi() {
  return (
    <section className='oquvchi'>
        <div className="container">
            <div className="divlar">
              
               <div className="matin">
                <h2>Zero hassle payments</h2>
                <p>Our payment is as easy as one two three. We accept most credit cards and debit cards. You can also link your PayPal account inside the app. Need to pay later? No worries! You can defer payment for up to a month.</p>
                <button>Learn More</button>
               </div>
                <div className="foto">
                <img src={qol} alt="" />
               </div>
            </div>
        </div>
    </section>
  )
}

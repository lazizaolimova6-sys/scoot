import React from 'react'
import bolm from '../images/images/about.svg'
import '../styles/about.css'
import qizil from '../images/images/qizil.svg'
import parij from '../images/images/parj.svg'
import sarq from '../images/images/sarqt.svg'
import tel from '../images/images/telcha.svg'
import odam from '../images/images/ishchi.svg'
import ishchi from '../images/images/odamlar.svg'
import odam2 from '../images/images/ishchi2.svg'
function About() {
  return (
    <section>
      <div className="container">
        <div className="bolm">
          <img src={bolm} alt="" />
        </div>
      </div>


<section>
  <div className="container">
    <div className="yevro">
    <div className="marika">
      <h2>Mobility for the digital era</h2>
      <p>Getting around should be simple (and even fun!) for everyone. We embrace technology to provide low cost, smart access to scooters at your fingertips.</p>
      
    </div>
    <div className="afrika">
      <img src={qizil} alt="" />
    </div>


  </div>

  </div>
  
</section>
<section>
  <div className="container">
    <div className="qulupnay">
      <div className="fotocha">
        <img src={parij} alt="" />
      </div>
      <div className="gukk">
        <h2>Better urban living</h2>
        <p>We’re helping connect cities and bring people closer together. Our scooters are also fully-electric and we offset the minimal carbon footprint for each ride.</p>
      </div>


    </div>
  </div>
</section>
<section>
  <div className="container">
    <div className="gul">
      <h2>Our values</h2>
    </div>
    <div className="umar">
      
      <div className="umar2">
        <img src={tel} alt="" />
        <h2>Our tech</h2>
        <p>We’re using cutting edge technology to drive accessible urban transportation forward. Our fully electric scooters are a joy to ride!</p>
      </div>
      <div className="umar2">
        <img src={odam2} alt="" />
        <h2>Our integrity</h2>
        <p>We are fully committed to deliver a great yet safe, sustainable micro-mobility experience in every city we serve.</p>
      </div>
      <div className="umar2">
        <img src={ishchi} alt="" />
        <h2>Our community</h2>
        <p>We support every community we serve. All workers are paid a living wage based on their location and are Scoot employees.</p>
      </div>
    </div>
  </div>
</section>
<section>
  <div className="container">

    <div className="sayor">
      <h2>FAQs</h2>
    </div>
    <div className="fofo">
      <div className="fofo9">
        <h2>How it works</h2>
      </div>
      <div className="sora5">
        <div className="sora6">
          <h2>How do I download the app?</h2>
          <p>To download the Scoot app, you can search “Scoot” in both the App and Google Play stores. An even simpler way to do it would be to click the relevant link at the bottom of this page and you’ll be re-directed to the correct page.</p>

        </div>
        <div className="sora7">
          <h2>Can I find a nearby Scoots?</h2>
         

        </div>
        <div className="sora3">
          <h2>Do I need a license to ride?</h2>


        </div>
      </div>
    </div>
    <div className="ikinchi">
      <div className="dov">
        <h2>Safe driving</h2>
      </div>
      <div className="yozma">
        <div className="dov3">
        <h2>Should I wear a helmet?</h2>
        <p>Yes, please do! All cities have different laws. But we strongly strongly strongly recommend always wearing a helmet regardless of the local laws. We like you and we want you to be as safe as possible while Scooting.</p>
      </div>
      <div className="dov7">
        <h2>How about the rules & regulations?</h2>
      </div>
      <div className="dov8">
        <h2>What if I damage my Scoot?</h2>
      </div>

      </div>
      
    </div>
  </div>
</section>

    </section>
    
   
  )
}

export default About

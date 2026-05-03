import React from 'react'
import salom from '../images/images/salom.svg'
import '../styles/header.css'
import { NavLink } from 'react-router-dom'

function Header() {
    return (
        <section>
            <div className="container">
                <div className="orab_turuvchi">
                   <NavLink to='/' >
                    <img src={salom} alt="" />
                    </NavLink> 
                    <ul>
                        
                        <NavLink to='/about'>
                            <li>About</li>
                            </NavLink>
                            <NavLink to='Locations/'>
                                 <li>Location</li>

                            </NavLink>
                            

                       <NavLink to='/careers'>
                          <li>Careers</li>

                       </NavLink>
                      
                    </ul>
                    <NavLink to='/locations'>
                         <button>Get Scootin</button>

                    </NavLink>
                   


                </div>
                
            </div>

        </section>






    )
}

export default Header

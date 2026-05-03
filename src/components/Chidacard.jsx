import React from 'react'
import '../styles/chida.css'

export default function Chidacard({img,text,ptext}) {
  return (
    <div className='sora' >
      <img src={img}alt="" />
      <h2>{text}</h2>
      <p>{ptext}</p>
    </div>
  )
}

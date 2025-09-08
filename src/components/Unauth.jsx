import React, { useContext } from 'react'
import { myContext } from '../App'

export default function Unauth() {
    const context = useContext(myContext)
    console.log(context);
  return (
    <div>
      
    </div>
  )
}

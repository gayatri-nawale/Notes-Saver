import { useState } from 'react'

import './App.css'
import Items from './components/Items'
function App() {


  return (
    <>
<h1 className="2px solid m-4 p-4 text-center text-2xl ">Notes Saver - Create, Edit, Delete</h1>

<div>

  <Items/>
</div>
     
    </>
  )
}

export default App

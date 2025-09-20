import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Input from './Components/Input'
import Buttons from './components/Buttons'



function App() {

  return (
    <div className='bg-white h-auto max-w-[300px] mx-auto rounded-sm mt-20'>
      <Input/>
      <Buttons></Buttons>
    </div>
  );
}

export default App;

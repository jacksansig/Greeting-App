import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [name, setName] = useState('');
  const [greeting, setGreeting] = useState('');

  const handleClick = ( ) => {
    if (name.trim())  {
      setGreeting(`Hello, ${name.trim()}!`)
    }
    else {
      setGreeting('Please enter your name.')
    }
  }

  return (
<div className='min-h-screen flex items-center justify-center bg-gray-900 px-4'>
  <div className='bg-gray-800 shadow-lg rounded-xl p-8 max-w-md w-full text-center'>
    <h1 className='text-2xl font-bold mb-4 text-gray-100'>Greeting App</h1>
    <input 
      type="text" 
      placeholder='Enter your name' 
      value={name}
      onChange={ (e) => setName(e.target.value) }
      className='border border-gray-600 rounded-md p-2 w-full mb-4 bg-gray-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500'
    />
    <button 
      onClick={handleClick}
      className='bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition'
    >
      Greet Me
    </button>
    {
      greeting && ( <p className='mt-6 text-lg font-medium text-gray-200'>{greeting}</p>)
    }
  </div>
</div>
  )
}

export default App

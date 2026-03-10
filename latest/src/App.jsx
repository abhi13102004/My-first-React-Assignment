import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Alert from './button'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h1>React First Assignment</h1>
     <div className='card'>
      <img 
        src="https://plus.unsplash.com/premium_photo-1661558817369-dbc33ce2fef3?w=1000&q=80" 
        alt="Interview" 
        style={{ width: '100%', maxWidth: '500px', borderRadius: '8px', marginBottom: '20px' }}
      />
      <button onClick={(Alert)}>
        Click Me
        </button>
        <ul>
          <li>First item</li>
          <li>Second item</li>
          <li>Third item</li>
          <li>Fourth item</li>
        </ul>
      </div>
    </>
  )
}

export default App

import './homepage.css'
import { Link } from 'react-router-dom';
const Homepage = () => {
  return (
    <div className='homepage'>
      <Link to='/dashboard'></Link>
      <div className='centre'>
        <h1>AL GPT</h1>
        <h2> Your One Stop Solution for AI Models</h2>
         <Link to="/dashboard">
          <button>Get Started</button> 
          </Link>
        </div>
        
    </div>
  )
}

export default Homepage;
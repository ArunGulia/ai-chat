import { Link } from 'react-router-dom';
import './chatList.css'

const ChatList = () => {
  return (
    <div className='chatList'>
      <span className='title'>DASHBOARD</span>
      <Link to='/dashboard'>Create a new Chat</Link>
      <Link to='/'>Explore GPT AI Models</Link>
      <Link to='/'>Contacts</Link>
      <hr />
      <span className='title'>RECENT CHATS</span>
      <div className='list'>
        <Link to='/'>Demo Chat</Link>
        <Link to='/'>Demo Chat</Link>
        <Link to='/'>Demo Chat</Link>
        <Link to='/'>Demo Chat</Link>
        <Link to='/'>Demo Chat</Link>
        <Link to='/'>Demo Chat</Link>
        <Link to='/'>Demo Chat</Link>
        <Link to='/'>Demo Chat</Link>
        <Link to='/'>Demo Chat</Link>
        <Link to='/'>Demo Chat</Link>
        <Link to='/'>Demo Chat</Link>
        <Link to='/'>Demo Chat</Link>

      </div>
      <hr/>
      <div className="upgrade">
        <img src='/logo.png' alt=''/>
        <div className='texts'>
         <span>Upgrade to AL GPT Pro</span>
         <span>get unlimited access to all GPT Pro models</span>
        </div>
      </div>
      
    </div>
  )
}

export default ChatList;
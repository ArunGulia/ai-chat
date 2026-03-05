import NewPrompt from '../../components/newprompt/NewPrompt';
import './chatPage.css';

const ChatPage = () => {


  return (
    <div className='chatPage'>
    <div className='wrapper'>  
      <div className='chat'>
        <div className='message'>Test Meassage from ai</div>
        <div className='message user'>Test Meassage from user Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo, debitis rem. Dolore aliquid impedit, deserunt in eveniet soluta optio iusto dolorum illo voluptas consequuntur omnis ut accusantium hic, quae excepturi!</div>
        <div className='message'>Test Meassage from ai</div>
        <div className='message user'>Test Meassage from user</div>
        <div className='message'>Test Meassage from ai</div>
        <div className='message user'>Test Meassage from user</div>
         <div className='message'>Test Meassage from ai</div>
        <div className='message user'>Test Meassage from user</div>
         <div className='message'>Test Meassage from ai</div>
        <div className='message user'>Test Meassage from user</div>
        <div className='message'>Test Meassage from ai</div>
        <div className='message user'>Test Meassage from user</div>
         <div className='message'>Test Meassage from ai</div>
        <div className='message user'>Test Meassage from user</div>
        <NewPrompt />
        
      </div>
    </div>
    </div>
  )
}

export default ChatPage
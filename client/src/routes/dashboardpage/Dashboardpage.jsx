import './dashboardPage.css'

const DashboardPage = () => {
  return (
    <div className='dashboardPage'>
      <div className="texts">
        
      <div className='options'>
       <div className="option">
        <img src='/chat.png' alt=''/>
        <span>Create New Chat</span>
       </div>
         <div className="option">
        <img src='/image.png' alt=''/>
        <span>Analyze Image</span>
       </div>
         <div className="option">
        <img src='/code.png' alt=''/>
        <span>Help me with code</span>
       </div>
      </div>
      </div>
      <div className='formContainer'>
        <form>
          <input type='text' placeholder='Ask me Anything'/>
          <button>
            <img src='/arrow.png' alt='' />
          </button>
        </form>
      </div>
    </div>
  )
}

export default DashboardPage;
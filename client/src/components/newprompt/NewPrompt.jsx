//import Upload from '../upload/Upload';
import './newPrompt.css'
import { useEffect, useRef } from 'react';

const NewPrompt = () => {

const endRef = useRef(null);

  useEffect(() =>{
    endRef.current?.scrollIntoView({ behaviour:"smooth"});
  }, []);

  return (
    <>
    <div className="endChat" ref={endRef}></div>
        <form className='newForm'>
            {/* <Upload /> */}
            <input id='file' type='file' multiple={false} hidden/>
            <input type='text' placeholder='Ask me anything...'/>
            <button>
                 <img src='/arrow.png' alt=''/>
            </button>
        </form>
    </>
  )
}

export default NewPrompt
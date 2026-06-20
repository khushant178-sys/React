import { useState,useCallback,useEffect,useRef } from 'react'
import './App.css'

function App() {
  const [length, setLenght] = useState(8);
  const[number,setNumber] = useState(false);
  const[character,setCharacter] = useState(false);
  const[password,setPassword] = useState("");
  const passref = useRef(null);

  let generator = useCallback(() =>{
    let pass = "";
    let str = "QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnm"
    if(number){
        str += "1234567890";
    }
    if(character){
        str += "~!@#$%^&*₹[]{}"; 
    }

    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
      
    }
    setPassword(pass);
  },[length,number,character,setPassword])

 useEffect(() =>{
    generator()
 },[length,number,character,generator])
 
 const copypassword = ()=>{
  passref.current?.select();
  window.navigator.clipboard.writeText(password);
 }
  return (
    <>
      <div className='w-150  mx-auto shadow-md rounded-lg text-orange-500 bg-gray-700 px-4 mb-120 h-37 text-xl'> <h2 className='text-3xl'> Password Generator </h2> 
        
        <div className='flex bg-white overflow-hidden rounded-lg mt-4'>

        <input 
        type='text'
        value={password}
        className='outline-none w-full bg-white text-black px-3 py-2'
        placeholder='Enter password'
        ref={passref}
        readOnly/>
        <button onClick={copypassword}>copy</button>

        </div>

        <div className='flex  justify-evenly mt-2'>

          <div>
          <input   
          type='range'
          min={6}
          max={100}
          value={length}
          onChange={(e) =>{setLenght(e.target.value)}}
          
          />
          <label>length : {length}</label>
        </div>

        <div>
          <input 
          type='checkbox'
          defaultChecked = {number}
          onChange={() =>{setNumber((prev) => !prev)}}/>
          <label>Numbers</label>
          </div>

          <div>
            <input 
            type='checkbox'
            defaultChecked = {character}
            onChange={() =>{
              setCharacter((pre) => !pre)
            }}/>
            <label>Characters</label>
          </div>
        </div>
      </div>
     
    </>
  )
}

export default App

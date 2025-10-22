import React, { useState } from 'react'

const BasicPasswordGen = () => {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(6);
  const [symbolAllowed, setSymbolAllowed] = useState(false);
  const [numbAllowed, setNumbAllowed] = useState(false);

 const GeneratePassword = ()=>{
  let pass = "";
  let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  if (numbAllowed)   str+="0123456789";
  if(symbolAllowed)   str+="!@#$%^&*(){}[]:'<>?,./~`' ";  
  
  for (let i = 0; i < length; i++) {
    let char = Math.floor(Math.random()*str.length);
    pass += str.charAt(char);
  }
  setPassword(pass);
 };
  
  const copyToClipboard = () => {
    if (password) {
      window.navigator.clipboard.writeText(password);
      alert('Password copied to clipboard');
    }
  }

  return (
     <div className="flex items-center justify-center h-screen bg-gray-900">
      <div className="bg-gray-800 text-white rounded-2xl shadow-lg p-8 w-96">
        <h1 className="text-2xl font-bold mb-6 text-center text-cyan-400">
          Password Generator
        </h1>

        <div className="flex items-center mb-4">
          <input
            type="text"
            placeholder="Your password will appear here"
            value={password}
            readOnly
            className="flex-1 bg-gray-700 p-2 rounded-l-md text-gray-300 placeholder-gray-500 focus:outline-none"
          />
          <button
          onClick={copyToClipboard}
          className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-r-md">
            Copy
          </button>
        </div>

        <div className="mb-4">
          <label className="block text-sm mb-1">Password Length</label>
          <input
            type="range"
            min="4"
            max="20"
            value={length}
            onChange={(e)=>setLength(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
          <div className="text-sm text-gray-400 text-right">Length: {length}</div>
        </div>

        <div className="space-y-2 mb-6">
          <label className="flex items-center space-x-2">
            <input type="checkbox" 
            checked={numbAllowed}
            onChange={(e)=>setNumbAllowed(!numbAllowed)}
            className="accent-cyan-500" />
            <span>Include Numbers</span>
          </label>

          <label className="flex items-center space-x-2">
            <input type="checkbox" 
            checked={symbolAllowed}
            onChange={(e)=>setSymbolAllowed(!symbolAllowed)}
            className="accent-cyan-500" />
            <span>Include Special Characters</span>
          </label>
        </div>

        <button 
        onClick={GeneratePassword}
        className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-2 rounded-md font-semibold transition-all">
          Generate Password
        </button>
      </div>
    </div>
  )
}

export default BasicPasswordGen
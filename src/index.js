import React from 'react';
import ReactDOM from 'react-dom/client';
import { useState } from 'react';

export default function Formulario(){
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleInput = (event) => (
    setName(event.target.value)
  )

  const handlePassWord = (event) => (
    setPassword(event.target.value)
  )

  const handleCLick = (event) => {
    event.preventDefault();
    setSubmitted(true);
  }

  return(
    <div>
      <form>
        <label>Nombre:</label>
        <input value={name} onChange={handleInput}></input>
        <label>Contraseña: </label>
        <input type="password" value={password} onChange={handlePassWord}/>
        <button onClick={handleCLick}>Enviar</button>
      </form>
      <span>
        <ul>
          { 
            submitted && (
              <div>
                <li>Nombre: {name}</li>
                <li>Contraseña: {password}</li>
              </div>
            )
          }
        </ul>
      </span>
    </div>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Formulario />
  </React.StrictMode>
);


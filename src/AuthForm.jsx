import React, { useState } from 'react';

const AuthForm = () => {

  const [islogin, setislogin] = useState(true);

  return (
    <div className='container'>
      <div className='form-container'>
        <div className='form-toggle'>
          <button 
            className={islogin ? 'active' : ""} 
            onClick={() => setislogin(true)}
          >
            Login
          </button>

          <button 
            className={!islogin ? 'active' : ""} 
            onClick={() => setislogin(false)}
          >
            Signup
          </button>
        </div>
        {islogin ?<>
        <div className='form'>
          <h2>login form</h2>
          <input type="email" placeholder='Email' />
          <input type="password" placeholder='Password' />
          <a href="#">Forget Password?</a>
          <button>Login</button>
          <p>Not a Member? <a href="#" onClick={()=>setislogin(false)}>Signup now</a></p>
        </div>
        </> :<>
        <div className='form'>
        <h2>Signup form</h2>
          <input type="email" placeholder='Email' />
          <input type="password" placeholder='Password' />
           <input type="password" placeholder='Confirm Password' />
           <button>Signup</button>
          </div>
        </>} 
      </div>
    </div>
  );
};

export default AuthForm;
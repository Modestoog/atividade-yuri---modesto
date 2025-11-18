import React from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../config/firebase";

export default function Auth() {

  const loginGoogle = async () => {
    try {
 await signInWithPopup(auth, googleProvider);
  
 alert("Você foi Logado!");
    } catch (err) {
        
      console.error(err);
    }
  };

  return (

    <div className="auth">
      <h2>Login</h2>
      <button onClick={loginGoogle}>Faça login com o Google</button> </div>
  );
}

import React, { useEffect, useState } from "react";
import { auth, db } from "../config/firebase";
import {
  collection,
  addDoc,
  getDocs
} from "firebase/firestore";

export default function locais() {

  const [nomelocal, adicionarlocal] = useState("");

  const [locais, setlocais] = useState([]);

  const colecaolocais = collection(db, "locais");

  const getlocais =  async () => {
    const data = await getDocs(colecaolocais);

    setlocais(data.docs.map((doc) => ({ ...doc.data(), id:   doc.id })));
  };

  const addlocal = async () => {
    if (!nomelocal) return;
    await addDoc(colecaolocais, {
      name: nomelocal,
      user: auth.currentUser.uid
    });
    adicionarlocal("");
    getlocais();
  };

  useEffect(() => {
    getlocais();
  }, []);

  return (
    <div>


      <h2> Locais  </h2>
     

      <input
        type="text"
    placeholder="Nome do local"
        value={nomelocal}

        onChange={(e) => adicionarlocal(e.target.value)}
      />  

      <button onClick={addlocal}>Adicionar </button>

      <ul>
        {locais.map((local) => (

            
          <li key={local.id}>{local.name}</li>
        ))}
      </ul>
    </div>
  );
}

import React from "react";
import { Layout } from "./components/Layout";

function App() {
  return (
    <Layout>
      <h1>Faça o Login</h1>

      <label htmlFor="emailInput">Email</label>
      <br />
      <input id="emailInput" type="email" />
      <br />
      <br />
      <label htmlFor="passwordInput">Senha</label>
      <br />
      <input id="passwordInput" type="password" />
      <br />
      <br />
      <button>Entrar</button>
    </Layout>
  );
}

export default App;

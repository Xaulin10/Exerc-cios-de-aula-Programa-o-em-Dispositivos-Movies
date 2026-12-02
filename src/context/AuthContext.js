import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);

  const entrar = (nome) => {
    const limpo = nome.trim();
    if (limpo === "") return; // ignora nomes vazios
    setUsuario(limpo);
  };

  const sair = () => setUsuario(null);

  const valor = { usuario, entrar, sair };

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (ctx === null) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider");
  }
  return ctx;
}

import { createContext, useContext, useState } from "react";

const temas = {
  claro: {
    fundo: "#F4F1EA",
    cartao: "#FFFFFF",
    text: "#1B1F27",
    textoSecundario: "#6B7280",
    primaria: "#2F5BD9",
    borda: "#D9D6CE",
  },
  escuro: {
    fundo: "#151A22",
    cartao: "#1F2631",
    texto: "#F1F3F7",
    textoSecundario: "#9AA3B2",
    primaria: "#8AA8FF",
    borda: "#2D3646",
  },
};

// 1. Criar o contexto
const ThemeContext = createContext(null);

// 2. Fornecer o provedor do contexto
export function ThemeProvider({ children }) {
  const [modo, setModo] = useState("claro");

  const alternarTema = () => {
    setModo((atual) => (atual === "claro" ? "escuro" : "claro"));
  };

  const valor = { modo, tema: temas[modo], alternarTema };

  return (
    <ThemeContext.Provider value={valor}>{children}</ThemeContext.Provider>
  );
}

// 3. consumir o contexto
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (ctx === null) {
    throw new Error("useTheme deve ser usado dentro de um ThemeProvider");
  }
  return ctx;
}

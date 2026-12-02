import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [itens, setItens] = useState([]);

  const adicionar = (produto) => {
    setItens((atual) => {
      const existe = atual.find((i) => i.id === produto.id);
      if (existe) {
        return atual.map((i) =>
          i.id === produto.id ? { ...i, quantidade: i.quantidade + 1 } : i,
        );
      }
      return [...atual, { ...produto, quantidade: 1 }];
    });
  };

  const remover = (id) => {
    setItens((atual) =>
      atual
        .map((i) => (i.id === id ? { ...i, quantidade: i.quantidade - 1 } : i))
        .filter((i) => i.quantidade > 0),
    );
  };

  const limpar = () => setItens([]);

  const totalItens = itens.reduce((soma, i) => soma + i.quantidade, 0);
  const totalPreco = itens.reduce(
    (soma, i) => soma + i.preco * i.quantidade,
    0,
  );

  const valor = { itens, adicionar, remover, limpar, totalItens, totalPreco };

  return <CartContext.Provider value={valor}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (ctx === null) {
    throw new Error("useCart deve ser usado dentro de um CartProvider");
  }
  return ctx;
}

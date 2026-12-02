# Loja Mobile - Context API

Exercício da disciplina de Dispositivos Móveis: uma app em **React Native com Expo (JavaScript)** que usa a **Context API** para partilhar três dados globais entre os ecrãs, sem _prop drilling_.

## Funcionalidades

- **Tema claro/escuro** (`ThemeContext`): o botão 🌙/☀️ do Header e o Switch "Modo escuro" do Perfil mudam o mesmo tema em toda a app.
- **Carrinho de compras** (`CartContext`): adicionar produtos, aumentar/diminuir a quantidade, ver o total e esvaziar o carrinho. O contador aparece no Header e no rótulo da aba "Carrinho (n)".
- **Login** (`AuthContext`, desafio): entrar com um nome no Perfil e ver "Olá, nome!" no Header. Sem sessão, aparece "Visitante".

## Ecrãs

| Ecrã     | O que mostra                                                                |
| -------- | --------------------------------------------------------------------------- |
| Header   | Nome da loja, saudação ao utilizador, contador do carrinho e botão do tema  |
| Produtos | Lista de 5 produtos com botão "+ Adicionar" e um contador de "Estado local" |
| Carrinho | Itens com quantidade, botões − e +, total e botão "Esvaziar"                |
| Perfil   | Formulário de login (ou botão Sair) e Switch "Modo escuro"                  |

## Como cada contexto funciona

Todos seguem a mesma receita: `createContext` → `Provider` → `useContext`.

| Contexto       | Hook         | Expõe                                                                 |
| -------------- | ------------ | --------------------------------------------------------------------- |
| `ThemeContext` | `useTheme()` | `modo`, `tema`, `alternarTema`                                        |
| `CartContext`  | `useCart()`  | `itens`, `adicionar`, `remover`, `limpar`, `totalItens`, `totalPreco` |
| `AuthContext`  | `useAuth()`  | `usuario`, `entrar`, `sair`                                           |

Pontos importantes:

- Cada hook **lança um erro** se for usado fora do respetivo Provider.
- O estado **nunca é mutado**: usa-se spread, `map` e `filter`.
- `totalItens` e `totalPreco` **não são estado**: calculam-se a partir dos itens com `reduce`.
- O texto do input de login é **estado local** do Perfil (`useState`), não está no contexto.
- O `Header` não recebe props. O `ProductCard` só recebe o produto e não passa nada do carrinho.

## Estrutura do projeto

```
loja-mobile/
├── App.js                  # Providers e troca de abas
├── index.js                # Ponto de entrada
├── respostas.md            # Respostas às perguntas teóricas
└── src/
    ├── context/            # ThemeContext, CartContext, AuthContext
    ├── screens/            # ProdutosScreen, CarrinhoScreen, PerfilScreen
    ├── components/         # Header, TabBar, ProductCard, AddButton
    └── data/produtos.js    # Lista de produtos
```

## Como executar

Requisitos: [Node.js](https://nodejs.org/) e a app **Expo Go** no telemóvel (o telemóvel e o computador têm de estar na mesma rede Wi-Fi).

```bash
npm install
npx expo start
```

Lê o código QR com o Expo Go. Se houver problemas de ligação, usa `npx expo start --tunnel`; se houver problemas de cache, usa `npx expo start -c`.

## Respostas teóricas

As respostas às quatro perguntas do exercício estão em [`respostas.md`](./respostas.md).

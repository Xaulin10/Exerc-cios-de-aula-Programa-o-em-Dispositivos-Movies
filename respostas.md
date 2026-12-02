# Respostas - Context API na Loja Mobile

## 1. O texto do input de login devia estar no AuthContext? Porquê?

Não. O texto do input é um estado local: só interessa ao `PerfilScreen`, que é o único componente que o usa. Fica num `useState` dentro do próprio ecrã.

Se estivesse no AuthContext, cada letra escrita mudaria o valor do contexto e todos os componentes que usam `useAuth()` (como o Header) voltariam a renderizar a cada tecla, sem precisarem desse dado. O que é global é só o resultado do login, o `usuario`, porque o Header e o Perfil precisam dele.

## 2. Quando o carrinho muda, que componentes voltam a renderizar?

Voltam a renderizar o `CartProvider` e todos os componentes que chamam `useCart()`:

- o `Header` (usa `totalItens`);
- a `TabBar` (usa `totalItens` no rótulo "Carrinho (n)");
- os `AddButton` (um por produto, usam `adicionar`);
- o `CarrinhoScreen`, quando está aberto (usa `itens`, `remover`, `limpar` e `totalPreco`).

Não voltam a renderizar o `Main`, o `ProdutosScreen`, o `ProductCard` nem o `PerfilScreen`, porque não usam `useCart()`. Como os `children` do Provider são os mesmos elementos, o React não os renderiza de novo só porque o valor do contexto mudou.

## 3. Porque usámos três contextos em vez de um só?

Porque cada contexto tem uma responsabilidade (tema, carrinho, utilizador) e muda por razões diferentes. Quando o valor de um contexto muda, todos os componentes que o consomem voltam a renderizar. Com um só contexto, adicionar um produto ao carrinho faria re-renderizar também quem só usa o tema ou o utilizador. Com três contextos separados, cada componente só reage aos dados que realmente usa.

Também fica o código mais organizado: cada ficheiro é mais pequeno e fácil de perceber, e cada hook (`useTheme`, `useCart`, `useAuth`) dá uma mensagem de erro específica quando é usado fora do seu Provider.

## 4. Em que caso trocariam Context por Redux ou Zustand?

Trocaria quando o estado global ficasse maior e mais complexo do que nesta app, por exemplo:

- muitos dados que mudam com muita frequência, porque o Context faz re-renderizar todos os consumidores, enquanto o Redux e o Zustand permitem a cada componente subscrever só a parte do estado de que precisa (selectors);
- lógica complexa de atualização do estado, com muitas ações diferentes, ou pedidos assíncronos à API;
- necessidade de ferramentas de depuração (por exemplo, o Redux DevTools), de middleware ou de persistência do estado;
- uma app grande com várias pessoas a trabalhar nela, onde convém uma estrutura mais rígida.

Para três dados simples e pouco frequentes, como o tema, o carrinho e o utilizador desta app, o Context chega.

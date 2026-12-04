# Mini Galeria

Aplicação móvel feita com **React Native** e **Expo**, desenvolvida nas aulas de Programação em Dispositivos Móveis. Permite tirar fotos com a câmara ou escolhê-las da galeria, mostrá-las numa grelha e **guardá-las de forma permanente no telemóvel**, para que continuem lá depois de fechar a app.

## Funcionalidades

- Tirar uma foto com a câmara.
- Escolher uma foto da galeria do telemóvel.
- Mostrar as fotos numa grelha de 3 colunas (`FlatList`), com a mais recente primeiro.
- Guardar cada foto numa pasta permanente da app (`expo-file-system`).
- Carregar as fotos guardadas sempre que a app abre.
- Apagar uma foto com um toque longo, com confirmação.
- Mostrar o número de fotos e o espaço que ocupam (em MB).
- Botão **Apagar tudo**, com confirmação.
- Respeitar as áreas seguras do Android (barra de estado e barra de navegação).

## Tecnologias

| Biblioteca                       | Para quê                          |
| -------------------------------- | --------------------------------- |
| `expo` / `react-native`          | Base da aplicação                 |
| `expo-image-picker`              | Câmara e galeria                  |
| `expo-file-system`               | Pastas e ficheiros no dispositivo |
| `react-native-safe-area-context` | Áreas seguras do ecrã             |

## Como correr o projeto

**Requisitos:** Node.js (versão LTS), npm e a app **Expo Go** instalada no telemóvel.

```bash
# 1. Clonar o repositório e entrar na pasta do projeto
git clone https://github.com/Xaulin10/Exerc-cios-de-aula-Programa-o-em-Dispositivos-Movies.git
cd Exerc-cios-de-aula-Programa-o-em-Dispositivos-Movies

# 2. Mudar para o branch da mini-galeria
git switch galeria-update

# 3. Instalar as dependências
npm install

# 4. Arrancar a app
npx expo start
```

Lê o QR code que aparece no terminal com a app **Expo Go** (Android) ou com a câmara (iPhone). O telemóvel e o computador têm de estar na mesma rede Wi-Fi.

> Se o QR code não ligar, usa `npx expo start --tunnel`. Se houver problemas de cache, usa `npx expo start -c`.

Se o projeto estiver numa subpasta, entra nela antes do passo 3.

## Estrutura

```
mini-galeria/
├── App.js          # Todo o código da aplicação
├── index.js        # Ponto de entrada (registerRootComponent)
├── app.json        # Configuração do Expo
├── package.json    # Dependências e scripts
└── assets/         # Ícones e imagens
```

## Como funciona

### Onde ficam as fotos

O `useState` perde os dados quando a app fecha, e o `ImagePicker` coloca as fotos na **cache**, que o sistema pode apagar. Por isso cada foto é copiada para uma pasta permanente:

| Onde             | Sobrevive a fechar a app? | Uso                                            |
| ---------------- | ------------------------- | ---------------------------------------------- |
| `useState`       | Não                       | O que o ecrã mostra enquanto a app está aberta |
| `Paths.cache`    | Nem sempre                | Ficheiros temporários                          |
| `Paths.document` | Sim                       | Fotos guardadas pela app                       |

### Fluxo principal

1. **Pasta:** `new Directory(Paths.document, 'fotos')` aponta para a pasta onde as fotos ficam.
2. **Guardar:** `guardarNaPasta(uri)` cria a pasta (se ainda não existir), copia a foto da cache com um nome único (`Date.now()`) e devolve o novo URI.
3. **Adicionar:** `adicionarFoto(uri)` guarda a cópia e põe a foto no início da lista (`{ id, uri }`).
4. **Carregar ao abrir:** um `useEffect` com `[]` lê a pasta, filtra só os ficheiros e ordena do mais recente para o mais antigo.
5. **Apagar:** `apagarFoto(foto)` pede confirmação com `Alert`, apaga o ficheiro **e** retira a foto do estado.
6. **Espaço ocupado:** soma o tamanho de cada ficheiro e converte para MB. Recalcula sempre que a lista de fotos muda.
7. **Apagar tudo:** apaga a pasta inteira, cria-a de novo vazia e limpa o estado.

### Android e a câmara

O Android pode reiniciar a app enquanto a câmara está aberta. Para não perder a foto, a app usa `ImagePicker.getPendingResultAsync()` ao arrancar, **depois** de carregar a pasta, para a recuperar.

## Limitações

- O `expo-file-system` **não funciona no navegador**: testa sempre num telemóvel (Expo Go).
- As fotos ficam guardadas só dentro da app. Se a app for desinstalada, perdem-se.
- Cada app tem a sua pasta e não vê os ficheiros das outras.

## Possíveis melhorias

- Legenda por foto (guardada com `AsyncStorage`).
- Ver a foto em grande num `Modal`.
- Partilhar a foto com `expo-sharing`.

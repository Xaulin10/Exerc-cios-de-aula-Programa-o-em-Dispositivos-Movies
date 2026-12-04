import { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  Pressable,
  FlatList,
  Image,
  Alert,
  StyleSheet,
  StatusBar,
  useWindowDimensions,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";
import { File, Directory, Paths } from "expo-file-system";

const COLUNAS = 3;
const PADDING = 16;
const MARGEM = 3;

// P1: a pasta permanente onde as fotos sao armazenadas
const pasta = new Directory(Paths.document, "fotos");

// P2: copiar a foto para a pasta permanente
async function guardarNaPasta(uri) {
  pasta.create({ idempotent: true });

  const origem = new File(uri);
  const extensao = uri.split(".").pop();
  const nome = `${Date.now()}.${extensao}`;
  const destino = new File(pasta, nome);

  await origem.copy(destino);
  return destino.uri;
}

function Galeria() {
  const [fotos, setFotos] = useState([]);
  const { width } = useWindowDimensions();

  const tamanho = (width - PADDING * 2) / COLUNAS - MARGEM * 2;

  // Desafio: Espaço ocupado e apagar tudo
  const mb = useMemo(() => {
    const total = pasta
      .list()
      .filter((item) => item instanceof File)
      .reduce((soma, f) => soma + (f.size ?? 0), 0);
    return (total / 1024 / 1024).toFixed(1);
  }, [fotos]);

  // p3: guardar a copia e retornar o URI
  async function adicionarFoto(uri) {
    const uriGuardado = await guardarNaPasta(uri);
    const nova = { id: uriGuardado, uri: uriGuardado };
    setFotos((atuais) => [nova, ...atuais]);
  }

  const adicionar = async (resultado) => {
    if (resultado && !resultado.canceled && resultado.assets?.length) {
      await adicionarFoto(resultado.assets[0].uri);
    }
  };

  // p4: ao abrir, carregar a pasta e recuperar pendente
  useEffect(() => {
    (async () => {
      try {
        pasta.create({ idempotent: true });

        const guardadas = pasta
          .list()
          .filter((item) => item instanceof File)
          .sort((a, b) => b.name.localeCompare(a.name))
          .map((f) => ({ id: f.uri, uri: f.uri }));

        setFotos(guardadas);

        // Se as condições forem verdadeiras, adiciona a imagem recuperada
        const pendente = await ImagePicker.getPendingResultAsync();
        if (pendente && !Array.isArray(pendente)) await adicionar(pendente);
      } catch (e) {
        console.log("Erro ao carregar:", e);
      }
    })();
  }, []);

  const tirarFoto = async () => {
    try {
      const p = await ImagePicker.requestCameraPermissionsAsync();
      if (!p.granted) return;
      await adicionar(await ImagePicker.launchCameraAsync({ quality: 0.7 }));
    } catch (e) {
      console.log("Erro câmara:", e);
    }
  };

  const escolherDaGaleria = async () => {
    try {
      const p = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!p.granted) return;
      await adicionar(
        await ImagePicker.launchImageLibraryAsync({ quality: 0.7 }),
      );
    } catch (e) {
      console.log("Erro galeria:", e);
    }
  };

  // P5: apagar com configuração (ficheiro e estado)
  function apagarFoto(foto) {
    Alert.alert("Apagar foto?", "Não dá para desfazer.", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Apagar",
        style: "destructive",
        onPress: async () => {
          new File(foto.uri).delete();
          setFotos((atuais) => atuais.filter((f) => f.id !== foto.id));
        },
      },
    ]);
  }

  function apagarTudo() {
    Alert.alert("Apagar tudo?", "Todas as fotos guardadas serão apagadas.", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Apagar tudo",
        style: "destructive",
        onPress: async () => {
          pasta.delete();
          pasta.create({ idempotent: true });
          setFotos([]);
        },
      },
    ]);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F7FA" />

      <View style={styles.container}>
        <Text style={styles.titulo}>Mini Galeria</Text>
        <Text style={styles.subtitulo}>
          {fotos.length === 0
            ? "Ainda não há fotos"
            : `${fotos.length} ${fotos.length === 1 ? "foto" : "fotos"} . Espaço ocupado: ${mb} MB`}
        </Text>

        <View style={styles.botoes}>
          <Pressable
            onPress={apagarTudo}
            disabled={fotos.length === 0}
            style={({ pressed }) => [
              styles.botaoApagar,
              fotos.length === 0 && styles.desativado,
              pressed && styles.premidoApagar,
            ]}
          >
            <Text style={styles.textoApagar}>Apagar tudo</Text>
          </Pressable>

          <Pressable
            onPress={tirarFoto}
            style={({ pressed }) => [styles.botao, pressed && styles.premido]}
          >
            <Text style={styles.textoBotao}>Tirar Foto</Text>
          </Pressable>

          <Pressable
            onPress={escolherDaGaleria}
            style={({ pressed }) => [styles.botao, pressed && styles.premido]}
          >
            <Text style={styles.textoBotao}>Escolher da Galeria</Text>
          </Pressable>
        </View>

        <FlatList
          data={fotos}
          numColumns={COLUNAS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Pressable onLongPress={() => apagarFoto(item)}>
              <Image
                source={{ uri: item.uri }}
                style={[styles.miniatura, { width: tamanho, height: tamanho }]}
              />
            </Pressable>
          )}
          ListEmptyComponent={
            <Text style={styles.vazio}>
              Tira uma foto ou escolhe uma da galeria para começar.
            </Text>
          }
          contentContainerStyle={styles.lista}
        />
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Galeria />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F5F7FA" },
  container: { flex: 1, paddingHorizontal: PADDING, paddingTop: 12 },
  titulo: { fontSize: 28, fontWeight: "700", color: "#1B2430" },
  subtitulo: { fontSize: 15, color: "#6B7686", marginTop: 2, marginBottom: 16 },
  botoes: { flexDirection: "row", gap: 12, marginBottom: 16 },
  botao: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#3D5AFE",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
  },
  premido: { backgroundColor: "#E8ECFF" },
  textoBotao: { fontSize: 16, fontWeight: "600", color: "#3D5AFE" },
  lista: { paddingBottom: 16 },
  miniatura: { margin: MARGEM, borderRadius: 8, backgroundColor: "#DDE2EA" },
  vazio: { textAlign: "center", color: "#6B7686", marginTop: 40 },
  botaoApagar: {
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#D32F2F",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    marginBottom: 16,
  },
  premidoApagar: { borderBlockColor: "#FDECEC" },
  desativado: { opacity: 0.4 },
  textoApagar: { fontSize: 16, fontWeight: "600", color: "#D32F2F" },
});

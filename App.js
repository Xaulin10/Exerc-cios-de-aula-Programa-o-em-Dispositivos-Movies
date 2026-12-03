import { useEffect, useState } from "react";
import {
  View,
  Text,
  Pressable,
  FlatList,
  Image,
  StyleSheet,
  StatusBar,
  useWindowDimensions,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";

const COLUNAS = 3;
const PADDING = 16;
const MARGEM = 3;

function Galeria() {
  const [fotos, setFotos] = useState([]);
  const { width } = useWindowDimensions();

  const tamanho = (width - PADDING * 2) / COLUNAS - MARGEM * 2;

  const adicionar = (resultado) => {
    if (resultado && !resultado.canceled && resultado.assets?.length) {
      const uri = resultado.assets[0].uri;
      setFotos((atuais) => [uri, ...atuais]);
    }
  };

  // O android pd reiniciar a app ao abrir a camara: recupera a foto perdida
  useEffect(() => {
    (async () => {
      try {
        const pendente = await ImagePicker.getPendingResultAsync();
        if (pendente && !Array(pendente)) adicionar(pendente);
      } catch (e) {
        console.log("Erro ao recuperar resultado pendente:", e);
      }
    })();
  }, []);

  const tirarFoto = async () => {
    try {
      const p = await ImagePicker.requestCameraPermissionsAsync();
      if (!p.granted) return;
      adicionar(await ImagePicker.launchCameraAsync({ quality: 0.7 }));
    } catch (e) {
      console.log("Erro camara", e);
    }
  };

  const escolherDaGaleria = async () => {
    try {
      const p = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!p.granted) return;
      adicionar(await ImagePicker.launchImageLibraryAsync({ quality: 0.7 }));
    } catch (e) {
      console.log("Erro galeria", e);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#F%F7FA" />

      <View style={styles.container}>
        <Text style={styles.titulo}>Mini Galeria</Text>
        <Text style={styles.subtitulo}>
          {fotos.length === 0
            ? "Ainda nao ha fotos"
            : `${fotos.length} ${fotos.length === 1 ? "foto" : "fotos"}`}
        </Text>

        <View style={styles.botoes}>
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
          keyExtractor={(uri, index) => uri + index}
          renderItem={({ item }) => (
            <Image
              source={{ uri: item }}
              style={[styles.miniatura, { width: tamanho, height: tamanho }]}
            />
          )}
          ListEmptyComponent={
            <Text style={styles.vazio}>
              Tira uma foto ou escolhe uma da galeria para comecar.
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
});

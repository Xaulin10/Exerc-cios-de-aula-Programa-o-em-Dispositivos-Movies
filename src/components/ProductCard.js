import { View, Text } from "react-native";
import { useTheme } from "../context/ThemeContext";
import AddButton from "./AddButton";

export default function ProductCard({ produto }) {
  const { tema } = useTheme();

  return (
    <View
      style={{
        backgroundColor: tema.cartao,
        borderColor: tema.borda,
        borderWidth: 1,
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
      }}
    >
      <Text style={{ color: tema.texto, fontSize: 16, fontWeight: "600" }}>
        {produto.nome}
      </Text>
      <Text style={{ color: tema.textoSecundario, marginTop: 4 }}>
        {produto.preco} CVE
      </Text>
      <AddButton produto={produto} />
    </View>
  );
}

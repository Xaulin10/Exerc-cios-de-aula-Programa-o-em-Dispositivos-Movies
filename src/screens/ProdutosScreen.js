import { useState } from "react";
import { ScrollView, Text, TouchableOpacity } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { produtos } from "../data/produtos";
import ProductCard from "../components/ProductCard";

export default function ProdutosScreen() {
  const { tema } = useTheme();
  const [contador, setContador] = useState(0);

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <TouchableOpacity
        onPress={() => setContador(contador + 1)}
        style={{
          backgroundColor: tema.primaria,
          padding: 12,
          borderRadius: 8,
          marginBottom: 16,
        }}
      >
        <Text
          style={{ color: tema.fundo, textAlign: "center", fontWeight: "bold" }}
        >
          Estado local: {contador}
        </Text>
      </TouchableOpacity>

      {produtos.map((p) => (
        <ProductCard key={p.id} produto={p} />
      ))}
    </ScrollView>
  );
}

import { Text, TouchableOpacity } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";

export default function AddButton({ produto }) {
  const { tema } = useTheme();
  const { adicionar } = useCart();

  return (
    <TouchableOpacity
      onPress={() => adicionar(produto)}
      style={{
        backgroundColor: tema.primaria,
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 8,
        marginTop: 10,
        alignSelf: "flex-start",
      }}
    >
      <Text style={{ color: tema.fundo, fontWeight: "bold" }}>+ Adicionar</Text>
    </TouchableOpacity>
  );
}

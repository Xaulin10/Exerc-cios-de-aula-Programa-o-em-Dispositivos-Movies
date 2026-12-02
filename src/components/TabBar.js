import { View, Text, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";

const abas = [
  { id: "produtos", rotulo: "Produtos" },
  { id: "carrinho", rotulo: "Carrinho" },
  { id: "perfil", rotulo: "Perfil" },
];

export default function TabBar({ abaAtiva, aoMudar }) {
  const { tema } = useTheme();
  const { totalItens } = useCart();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        flexDirection: "row",
        backgroundColor: tema.cartao,
        borderTopWidth: 1,
        borderTopColor: tema.borda,
        paddingBottom: insets.bottom + 8,
      }}
    >
      {abas.map((aba) => (
        <TouchableOpacity
          key={aba.id}
          onPress={() => aoMudar(aba.id)}
          style={{ flex: 1, paddingVertical: 14, alignItems: "center" }}
        >
          <Text
            style={{
              color: abaAtiva === aba.id ? tema.primaria : tema.textoSecundario,
              fontWeight: abaAtiva === aba.id ? "bold" : "normal",
            }}
          >
            {aba.id === "carrinho" ? `Carrinho (${totalItens})` : aba.rotulo}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

import { View, Text, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { tema, modo, alternarTema } = useTheme();
  const { totalItens } = useCart();
  const { usuario } = useAuth();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        backgroundColor: tema.cartao,
        borderBottomWidth: 1,
        borderBottomColor: tema.borda,
        paddingTop: insets.top + 12,
        paddingBottom: 12,
        paddingHorizontal: 16,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <View>
        <Text style={{ color: tema.texto, fontSize: 20, fontWeight: "bold" }}>
          Loja Mobile
        </Text>
        <Text style={{ color: tema.textoSecundario, fontSize: 13 }}>
          {usuario ? `Olá, ${usuario}!` : "Visitante"}
        </Text>
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
        <Text style={{ color: tema.texto, fontSize: 16 }}>🛒 {totalItens}</Text>
        <TouchableOpacity onPress={alternarTema}>
          <Text style={{ fontSize: 24 }}>{modo === "claro" ? "🌙" : "☀️"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

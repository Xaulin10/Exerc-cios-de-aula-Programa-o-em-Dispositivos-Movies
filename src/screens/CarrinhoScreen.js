import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";

export default function CarrinhoScreen() {
  const { tema } = useTheme();
  const { itens, adicionar, remover, limpar, totalPreco } = useCart();

  if (itens.length === 0) {
    return (
      <View style={{ flex: 1, padding: 16, justifyContent: "center" }}>
        <Text style={{ color: tema.textoSecundario, textAlign: "center" }}>
          O carrinho está vazio.
        </Text>
      </View>
    );
  }

  const botao = {
    backgroundColor: tema.primaria,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {itens.map((item) => (
          <View
            key={item.id}
            style={{
              backgroundColor: tema.cartao,
              borderColor: tema.borda,
              borderWidth: 1,
              borderRadius: 12,
              padding: 16,
              marginBottom: 12,
            }}
          >
            <Text
              style={{ color: tema.texto, fontSize: 16, fontWeight: "600" }}
            >
              {item.nome}
            </Text>
            <Text style={{ color: tema.textoSecundario, marginTop: 4 }}>
              {item.preco} CVE × {item.quantidade} ={" "}
              {item.preco * item.quantidade} CVE
            </Text>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 16,
                marginTop: 12,
              }}
            >
              <TouchableOpacity style={botao} onPress={() => remover(item.id)}>
                <Text
                  style={{
                    color: tema.fundo,
                    fontWeight: "bold",
                    fontSize: 18,
                  }}
                >
                  −
                </Text>
              </TouchableOpacity>
              <Text style={{ color: tema.texto, fontSize: 16 }}>
                {item.quantidade}
              </Text>
              <TouchableOpacity style={botao} onPress={() => adicionar(item)}>
                <Text
                  style={{
                    color: tema.fundo,
                    fontWeight: "bold",
                    fontSize: 18,
                  }}
                >
                  +
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      <View
        style={{
          padding: 16,
          borderTopWidth: 1,
          borderTopColor: tema.borda,
          backgroundColor: tema.cartao,
        }}
      >
        <Text style={{ color: tema.texto, fontSize: 18, fontWeight: "bold" }}>
          Total: {totalPreco} CVE
        </Text>
        <TouchableOpacity
          onPress={limpar}
          style={{
            marginTop: 12,
            padding: 12,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: tema.primaria,
            alignItems: "center",
          }}
        >
          <Text style={{ color: tema.primaria, fontWeight: "bold" }}>
            Esvaziar
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

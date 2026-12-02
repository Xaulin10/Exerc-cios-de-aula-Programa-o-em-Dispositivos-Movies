import { useState } from "react";
import { View, Text, Switch, TextInput, TouchableOpacity } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";

export default function PerfilScreen() {
  const { tema, modo, alternarTema } = useTheme();
  const { usuario, entrar, sair } = useAuth();
  const [nome, setNome] = useState(""); // estado local

  const cartao = {
    backgroundColor: tema.cartao,
    borderColor: tema.borda,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  };

  const botao = {
    backgroundColor: tema.primaria,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 12,
  };

  const aoEntrar = () => {
    entrar(nome);
    setNome("");
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <View style={cartao}>
        {usuario ? (
          <>
            <Text style={{ color: tema.texto, fontSize: 16 }}>
              Sessão iniciada como {usuario}
            </Text>
            <TouchableOpacity style={botao} onPress={sair}>
              <Text style={{ color: tema.fundo, fontWeight: "bold" }}>
                Sair
              </Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Text style={{ color: tema.texto, fontSize: 16, marginBottom: 8 }}>
              Entrar
            </Text>
            <TextInput
              value={nome}
              onChangeText={setNome}
              placeholder="O teu nome"
              placeholderTextColor={tema.textoSecundario}
              style={{
                color: tema.texto,
                borderColor: tema.borda,
                borderWidth: 1,
                borderRadius: 8,
                padding: 10,
              }}
            />
            <TouchableOpacity style={botao} onPress={aoEntrar}>
              <Text style={{ color: tema.fundo, fontWeight: "bold" }}>
                Entrar
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      <View
        style={{
          ...cartao,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Text style={{ color: tema.texto, fontSize: 16 }}>Modo escuro</Text>
        <Switch value={modo === "escuro"} onValueChange={alternarTema} />
      </View>
    </View>
  );
}

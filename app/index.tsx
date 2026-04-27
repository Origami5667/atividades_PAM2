import { useState } from "react";
import { View, Text, Image, TextInput, StyleSheet, TouchableOpacity } from "react-native";
import { AntDesign } from '@expo/vector-icons';

export default function Login() {
  const [nome, setNome] = useState("");
  const [senha, setSenha] = useState("");

  return (
    <View style={estilos.fundo}>
      <View style={estilos.cabecalho}>
        <Image
          source={require("../assets/images/user.jpg")}
          style={estilos.userIcon}
        ></Image>
        <Text style={estilos.titulo}>Login</Text>
        <Text>Entre com seus dados</Text>
      </View>

      <View>
        <TextInput
          style={estilos.caixaTexto}
          placeholder="Coloque seu nome de usuário"
          value={nome}
          onChangeText={setNome}
        />
        <TextInput
          style={estilos.caixaTexto}
          placeholder="Coloque sua senha"
          value={senha}
          onChangeText={setSenha}
        />
        <View style={estilos.lembrarSenha}>
            <Text>Não lembra a senha?</Text>
            <Text onPress={() => {}} style={estilos.recSenha}>Clique aqui</Text>
        </View>
      </View>
      <TouchableOpacity style={estilos.botao}>
        <Text style={{ fontWeight: "bold", fontSize: 17 }}>Entrar</Text>
      </TouchableOpacity>
      <Text>Ou</Text>
      <TouchableOpacity style={estilos.botaoGoogle}>
        <AntDesign name="google" size={24} color="white" style={estilos.icone} />
        <Text style={{ fontWeight: "bold", fontSize: 17 }}>Continuar com google</Text>
      </TouchableOpacity>
      <View >
        <Text onPress={() => {}} style={estilos.recSenha}>Não tem uma conta? Cadastre-se</Text>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  fundo: {
    backgroundColor: "#c4bdb2",
    justifyContent: "center",
    alignItems: "center",
    width : "100%",
    height : "100%",
    //Alinha ele mesmo no centro da tela
    alignSelf : "center",
  },
  cabecalho: {
    alignItems: "center",
    margin: 20,
  },
  userIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  caixaTexto: {
    //borderWidth : 3,
    margin : 8,
    width : 300,
    borderRadius : 8,
    backgroundColor : "#f3f3f3",
    padding : 10,
  },
  titulo : {
    fontSize : 30,
    fontWeight : "bold",
  },
  botao :{
    margin: 20,
    width : 300,
    borderRadius : 30,
    backgroundColor : "#fcb046",
    padding : 10,
    alignItems : "center",
  },
  lembrarSenha : {
    flex : 1,
    flexDirection : "row",
    justifyContent : "flex-end",
    margin: 8
  },
  recSenha : {
    color : "blue"
  },
  botaoGoogle :{
    margin: 20,
    width : 300,
    borderRadius : 30,
    backgroundColor : "#ffebd0",
    padding : 10,
    alignItems : "center",
    justifyContent : "center",
    flexDirection : "row",
  },
  icone : {
    marginRight : 10,
    color : "red"
  }
});

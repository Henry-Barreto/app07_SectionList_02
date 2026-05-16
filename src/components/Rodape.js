import React from 'react';
import { View, Text } from 'react-native';
import estilos1 from '../styleSheet/estilos1';

export default function Rodape() {
  const dataAtual = new Date();
  const dataFormatada = `${dataAtual.getDate().toString().padStart(2, '0')}/${(dataAtual.getMonth() + 1)
    .toString()
    .padStart(2, '0')}/${dataAtual.getFullYear()}`;

  return (
    <View style={estilos1.rodape}>
      <View style={estilos1.logoContainer}>
        <Text style={{ fontSize: 18, marginRight: 10 }}>🏛️</Text>
        <Text style={estilos1.nomeAutor}>Henrique Barreto</Text>
      </View>
      <Text style={estilos1.dataRodape}>{dataFormatada}</Text>
    </View>
  );
}

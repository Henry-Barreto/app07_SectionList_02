import React from 'react';
import { View, Text } from 'react-native';
import estilos1 from '../styleSheet/estilos1';

export default function Cabecalho() {
  return (
    <View style={estilos1.cabecalho}>
      <Text style={estilos1.titulo}>SECTIONLIST</Text>
      <Text style={{ fontSize: 40, marginBottom: 10 }}>✓ ✓ ✓</Text>
      <Text style={estilos1.subtitulo}>Lista de Tarefas</Text>
    </View>
  );
}

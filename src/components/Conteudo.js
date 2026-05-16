import React from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  SectionList,
  Alert,
  Platform,
} from 'react-native';
import estilos1 from '../styleSheet/estilos1';

export default function Conteudo({
  tarefa,
  setTarefa,
  data,
  setData,
  onAdicionar,
  secoes,
  onDeleteTarefa,
}) {
  function mostraAlerta(item) {
    const mensagem = `Deseja remover a tarefa "${item.tarefa}" (${item.data})?`;

    if (Platform.OS === 'web') {
      const confirmacao = window.confirm(mensagem);
      if (confirmacao) {
        onDeleteTarefa(item.id);
      }
    } else {
      Alert.alert(
        'Confirmação de Exclusão',
        mensagem,
        [
          {
            text: 'Cancelar',
            onPress: () => console.log('Cancelado'),
            style: 'cancel',
          },
          {
            text: 'Remover',
            onPress: () => onDeleteTarefa(item.id),
            style: 'destructive',
          },
        ]
      );
    }
  }

  function renderItem({ item }) {
    return (
      <TouchableOpacity
        style={estilos1.itemTarefa}
        onPress={() => mostraAlerta(item)}
      >
        <Text style={estilos1.itemTarefaTexto}>{item.tarefa}</Text>
      </TouchableOpacity>
    );
  }

  function renderSectionHeader({ section: { title } }) {
    return (
      <View style={estilos1.sectionHeader}>
        <Text style={estilos1.sectionHeaderTexto}>{title}</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      {/* Inputs e Botão */}
      <View style={estilos1.conteudoInputs}>
        <TextInput
          style={estilos1.input}
          placeholder="Digite a tarefa"
          value={tarefa}
          onChangeText={setTarefa}
          placeholderTextColor="#999"
        />
        <TextInput
          style={estilos1.input}
          placeholder="Data (ex: 10/05/2026)"
          value={data}
          onChangeText={setData}
          placeholderTextColor="#999"
        />
        <TouchableOpacity style={estilos1.botaoAdicionar} onPress={onAdicionar}>
          <Text style={estilos1.botaoAdicionarTexto}>Adicionar</Text>
        </TouchableOpacity>
      </View>

      {/* SectionList */}
      <View style={estilos1.sectionListContainer}>
        <SectionList
          sections={secoes}
          keyExtractor={(item, index) => item.id + index}
          renderItem={renderItem}
          renderSectionHeader={renderSectionHeader}
          scrollEnabled={true}
        />
      </View>
    </View>
  );
}

import React, { useState, useEffect } from 'react';
import { View, StatusBar } from 'react-native';
import Cabecalho from './src/components/Cabecalho';
import Conteudo from './src/components/Conteudo';
import Rodape from './src/components/Rodape';
import dadosTarefas from './src/dados/tarefas.json';
import estilos1 from './src/styleSheet/estilos1';

export default function App() {
  const [tarefas, setTarefas] = useState(dadosTarefas);
  const [tarefa, setTarefa] = useState('');
  const [data, setData] = useState('');

  // Função para agrupar tarefas por data em ordem crescente
  function agruparTarefasPorData() {
    // Função para converter data em objeto Date para comparação
    const converterData = (dataStr) => {
      const [dia, mes, ano] = dataStr.split('/');
      return new Date(ano, mes - 1, dia);
    };

    // Agrupar tarefas por data
    const grupos = {};
    tarefas.forEach((tarefa) => {
      if (!grupos[tarefa.data]) {
        grupos[tarefa.data] = [];
      }
      grupos[tarefa.data].push(tarefa);
    });

    // Ordenar datas em ordem crescente
    const datasOrdenadas = Object.keys(grupos).sort(
      (a, b) => converterData(a) - converterData(b)
    );

    // Montar array de seções para o SectionList
    const secoes = datasOrdenadas.map((data) => ({
      title: data,
      data: grupos[data],
    }));

    return secoes;
  }

  // Função para adicionar tarefa
  function adicionarTarefa() {
    if (tarefa.trim() === '' || data.trim() === '') {
      alert('Por favor, preencha todos os campos!');
      return;
    }

    const novaTarefa = {
      id: Date.now().toString(),
      tarefa: tarefa,
      data: data,
    };

    setTarefas([...tarefas, novaTarefa]);
    setTarefa('');
    setData('');
  }

  // Função para deletar tarefa
  function deletarTarefa(id) {
    const tarefasAtualizadas = tarefas.filter((t) => t.id !== id);
    setTarefas(tarefasAtualizadas);
  }

  const secoes = agruparTarefasPorData();

  return (
    <View style={estilos1.container}>
      <StatusBar barStyle="light-content" backgroundColor="#7cb342" />
      <Cabecalho />
      <Conteudo
        tarefa={tarefa}
        setTarefa={setTarefa}
        data={data}
        setData={setData}
        onAdicionar={adicionarTarefa}
        secoes={secoes}
        onDeleteTarefa={deletarTarefa}
      />
      <Rodape />
    </View>
  );
}

import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#7cb342',
    paddingTop: 30,
  },
  
  // Cabeçalho
  cabecalho: {
    backgroundColor: '#7cb342',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },
  
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  
  icone: {
    width: 60,
    height: 60,
    marginBottom: 10,
  },
  
  subtitulo: {
    fontSize: 18,
    color: '#ff9800',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  
  // Conteúdo (Inputs e Botão)
  conteudoInputs: {
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  
  input: {
    backgroundColor: '#fff9c4',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 10,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#fff59d',
  },
  
  botaoAdicionar: {
    backgroundColor: '#8b4513',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 6,
    alignItems: 'center',
  },
  
  botaoAdicionarTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  
  // SectionList
  sectionListContainer: {
    flex: 1,
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  
  sectionHeader: {
    backgroundColor: '#555',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 4,
    marginTop: 10,
    marginBottom: 5,
  },
  
  sectionHeaderTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  
  itemTarefa: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 15,
    marginBottom: 8,
    borderRadius: 6,
    borderLeftWidth: 4,
    borderLeftColor: '#ff6f00',
  },
  
  itemTarefaTexto: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  
  // Rodapé
  rodape: {
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  logoImagem: {
    width: 40,
    height: 40,
    marginRight: 10,
  },
  
  nomeAutor: {
    fontWeight: 'bold',
    fontSize: 12,
    marginRight: 20,
  },
  
  dataRodape: {
    fontSize: 11,
    color: '#666',
  },
});

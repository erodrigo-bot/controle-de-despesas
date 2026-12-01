
import { useContext, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { DespesasContext } from '../context/DespesasContext';

export default function CadastroScreen({ navigation }) {
  const { adicionarDespesa } = useContext(DespesasContext);

  const [nome, setNome] = useState('');
  const [categoria, setCategoria] = useState('');
  const [valor, setValor] = useState('');
  const [erro, setErro] = useState('');
  const [salvando, setSalvando] = useState(false);

  async function salvarDespesa() {
    const valorNumerico = Number(valor.replace(',', '.'));

    setErro('');

    if (!nome.trim() || !categoria.trim() || !valor.trim()) {
      setErro('Preencha todos os campos!');
      return;
    }

    if (!Number.isFinite(valorNumerico) || valorNumerico <= 0) {
      setErro('Digite um valor válido maior que zero!');
      return;
    }

    try {
      setSalvando(true);

      await adicionarDespesa({
        nome: nome.trim(),
        categoria: categoria.trim(),
        valor: valorNumerico,
      });

      navigation.goBack();

    } catch (error) {
      setErro('Não foi possível salvar a despesa. Verifique sua internet e tente novamente.');

      console.log('Erro ao salvar despesa:', error);

    } finally {
      setSalvando(false);
    }
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Nova despesa</Text>

      <Text style={styles.label}>Nome da despesa</Text>

      <TextInput
        style={styles.input}
        placeholder="Ex: Lanche"
        value={nome}
        onChangeText={setNome}
      />

      <Text style={styles.label}>Categoria</Text>

      <TextInput
        style={styles.input}
        placeholder="Ex: Alimentação"
        value={categoria}
        onChangeText={setCategoria}
      />

      <Text style={styles.label}>Valor (R$)</Text>

      <TextInput
        style={styles.input}
        placeholder="Ex: 25,00"
        value={valor}
        onChangeText={setValor}
        keyboardType="decimal-pad"
      />

      {erro !== '' && (
        <Text style={styles.erro}>{erro}</Text>
      )}

      <TouchableOpacity
        style={styles.botao}
        onPress={salvarDespesa}
        disabled={salvando}
      >
        <Text style={styles.textoBotao}>
          {salvando ? 'Salvando...' : 'Salvar despesa'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botaoVoltar}
        onPress={() => navigation.goBack()}
        disabled={salvando}
      >
        <Text style={styles.textoVoltar}>Cancelar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    padding: 20,
  },
  titulo: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#166534',
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    marginTop: 15,
  },
  input: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  erro: {
    color: '#dc2626',
    marginTop: 15,
    fontWeight: 'bold',
  },
  botao: {
    backgroundColor: '#166534',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
  },
  textoBotao: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  botaoVoltar: {
    padding: 15,
    alignItems: 'center',
    marginBottom: 20,
  },
  textoVoltar: {
    color: '#64748b',
    fontWeight: 'bold',
  },
});

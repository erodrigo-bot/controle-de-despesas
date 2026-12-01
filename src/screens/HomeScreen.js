
import { useContext } from 'react';

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { DespesasContext } from '../context/DespesasContext';

export default function HomeScreen({ navigation }) {
  const {
    despesas,
    carregando,
    erro,
    recarregar,
  } = useContext(DespesasContext);

  const total = despesas.reduce(
    (soma, item) => soma + item.valor,
    0
  );

  function formatarValor(valor) {
    return valor.toFixed(2).replace('.', ',');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Meu Controle de Gastos
      </Text>

      <Text style={styles.subtitulo}>
        Organize suas despesas!
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Total gasto</Text>

        <Text style={styles.total}>
          R$ {formatarValor(total)}
        </Text>

        <Text style={styles.label}>
          {despesas.length} despesas cadastradas
        </Text>
      </View>

      <Text style={styles.secao}>Minhas despesas</Text>

      {carregando && (
        <Text style={styles.aviso}>
          Carregando despesas...
        </Text>
      )}

      {erro !== '' && (
        <View>
          <Text style={styles.erro}>
            {erro}
          </Text>

          <TouchableOpacity onPress={recarregar}>
            <Text style={styles.tentarNovamente}>
              Tentar novamente
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {!carregando && erro === '' && (
        <FlatList
          data={despesas}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            <Text style={styles.vazio}>
              Nenhuma despesa cadastrada ainda.
            </Text>
          }
          renderItem={({ item }) => (
            <View style={styles.despesa}>
              <View>
                <Text style={styles.nome}>{item.nome}</Text>
                <Text style={styles.categoria}>
                  {item.categoria}
                </Text>
              </View>

              <Text style={styles.valor}>
                R$ {formatarValor(item.valor)}
              </Text>
            </View>
          )}
        />
      )}

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('Cadastro')}
      >
        <Text style={styles.textoBotao}>
          + Adicionar despesa
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    padding: 20,
    paddingTop: 25,
  },
  titulo: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#166534',
  },
  subtitulo: {
    fontSize: 16,
    color: '#64748b',
    marginTop: 5,
  },
  card: {
    backgroundColor: '#166534',
    padding: 22,
    borderRadius: 14,
    marginTop: 25,
  },
  label: {
    color: '#dcfce7',
    fontSize: 16,
  },
  total: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  secao: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 12,
  },
  aviso: {
    textAlign: 'center',
    color: '#64748b',
    margin: 15,
  },
  erro: {
    color: '#dc2626',
    textAlign: 'center',
    margin: 10,
  },
  tentarNovamente: {
    color: '#166534',
    textAlign: 'center',
    fontWeight: 'bold',
    padding: 10,
  },
  vazio: {
    color: '#64748b',
    marginTop: 20,
    textAlign: 'center',
  },
  despesa: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nome: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  categoria: {
    color: '#64748b',
    marginTop: 4,
  },
  valor: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#166534',
  },
  botao: {
    backgroundColor: '#166534',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 10,
  },
  textoBotao: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

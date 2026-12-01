
import {
  createContext,
  useState,
  useEffect,
} from 'react';

import {
  salvarDespesa,
  buscarDespesas,
} from '../../util/http';

export const DespesasContext = createContext();

export function DespesasProvider({ children }) {
  const [despesas, setDespesas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  async function carregarDespesas() {
    setCarregando(true);
    setErro('');

    try {
      const dados = await buscarDespesas();

      if (dados) {
        const lista = Object.entries(dados).map(
          ([id, despesa]) => ({
            ...despesa,
            id,
          })
        );

        setDespesas(lista);
      } else {
        setDespesas([]);
      }
    } catch (error) {
      setErro('Não foi possível carregar as despesas. Verifique sua conexão.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarDespesas();
  }, []);

  async function adicionarDespesa(despesa) {
    const resultado = await salvarDespesa(despesa);

    setDespesas((listaAtual) => [
      ...listaAtual,
      {
        ...despesa,
        id: resultado.name,
      },
    ]);
  }

  return (
    <DespesasContext.Provider
      value={{
        despesas,
        adicionarDespesa,
        carregando,
        erro,
        recarregar: carregarDespesas,
      }}
    >
      {children}
    </DespesasContext.Provider>
  );
}

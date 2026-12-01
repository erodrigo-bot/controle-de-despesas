
const BASE_URL = 'https://meu-controle-de-gastos-ff226-default-rtdb.firebaseio.com';

export async function salvarDespesa(despesa) {
  const resposta = await fetch(`${BASE_URL}/despesas.json`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(despesa),
  });

  if (!resposta.ok) {
    throw new Error('Não foi possível salvar a despesa.');
  }

  return await resposta.json();
}

export async function buscarDespesas() {
  const resposta = await fetch(`${BASE_URL}/despesas.json`);

  if (!resposta.ok) {
    throw new Error('Não foi possível buscar as despesas.');
  }

  return await resposta.json();
}

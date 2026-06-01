const API_URL = 'http://localhost:3001/api/purchases';

export const createPurchase = async (purchaseData) => {
  const response = await fetch(`${API_URL}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(purchaseData)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Error al comprar entradas');
  }

  return data;
};
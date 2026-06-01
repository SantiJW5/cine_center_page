const API_URL = 'http://localhost:3001/api/users';

export const getUserPurchases = async (userId) => {
  const response = await fetch(`${API_URL}/${userId}/purchases`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Error al obtener historial');
  }

  return data;
};
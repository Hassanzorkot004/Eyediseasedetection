const API_URL = "http://localhost:8000";

export const predictImage = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  try {
    const response = await fetch(`${API_URL}/predict`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Erreur lors de la prédiction de l'image:", error);
    throw error;
  }
};

export const fetchHistory = async () => {
  try {
    const response = await fetch(`${API_URL}/history`);

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Erreur lors de la récupération de l'historique:", error);
    throw error;
  }
};

// Nouvelle fonction pour supprimer une prédiction
export const deletePrediction = async (id) => {
  try {
    const response = await fetch(`${API_URL}/history/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Erreur lors de la suppression:", error);
    throw error;
  }
};
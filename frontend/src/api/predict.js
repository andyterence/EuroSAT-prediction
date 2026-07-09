export async function predictImage(file) {
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch("http://localhost:8000/api/predict/", {
    method: "POST",
    body: formData,
  });
  if (!res.ok) throw new Error("Erreur lors de la prédiction");
  return res.json();
}
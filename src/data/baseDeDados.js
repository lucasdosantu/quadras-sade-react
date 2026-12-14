const modulosBairros = import.meta.glob("./bairros/*.js", { eager: true });

const APELIDOS_BAIRROS = {
  "parque 11": ["pq 11", "pk 11", "pq xi", "pk xi", "parque xi"],
  "parque 12": ["pq 12", "pk 12", "pq xii", "pk xii", "parque xii", "queiroz"],
  "parque 13": ["pq 13", "pk 13", "pq xiii", "pk xiii", "parque xiii"],
  "parque 14": ["pq 14", "pk 14", "pq xiv", "pk xiv", "parque xiv"],
  "parque 15": ["pq 15", "pk 15", "pq xv", "pk xv", "parque xv"],
  "parque 16": ["pq 16", "pk 16", "pq xvi", "pk xvi", "parque xvi"],
  "parque 17": ["pq 17", "pk 17", "pq xvii", "pk xvii", "parque xvii"],
  "maria auxiliadora": ["mª", "ma aux"],
  "setor de mansoes bittencourt": ["smb"],
  "parque santo antonio": ["pq st antonio", "pk st antonio", "pq sad", "pk sad"],
  "jardim de ala": ["jd ala"],
};

function normalizarTexto(texto = "") {
  return String(texto)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

const dadosBrutos = Object.values(modulosBairros).flatMap(
  (modulo) => modulo.default || [],
);

export const baseDeDados = dadosBrutos.map((item) => {
  const chaveBairro = normalizarTexto(item.bairro);
  const listaApelidos = APELIDOS_BAIRROS[chaveBairro] || [];

  return {
    ...item,
    apelidosBusca: listaApelidos.join(" "),
  };
});

export const totalQuadrasMapeadas = baseDeDados.length;

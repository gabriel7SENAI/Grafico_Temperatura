import { database } from "./firebaseConfig.js";
import {
  ref,
  push,
  onChildAdded,
} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-database.js";

let temperatura = document.getElementById("temperatura");

// arrays do gráfico
let labels = [];
let dados = [];

// cria o gráfico UMA VEZ
const ctx = document.getElementById("grafico");

const grafico = new Chart(ctx, {
  type: "line",
  data: {
    labels: labels,
    datasets: [
      {
        label: "Temperatura (°C)",
        data: dados,
        borderColor: "#38bdf8",
        backgroundColor: "rgba(56, 189, 248, 0.2)",
        tension: 0.3, // deixa a linha suave
        fill: true,
      },
    ],
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "#fff",
        },
      },
    },
    scales: {
      x: {
        ticks: { color: "#fff" },
      },
      y: {
        ticks: { color: "#fff" },
      },
    },
  },
});

// referência do Firebase
const referencia = ref(database, "temperaturas");

// 🔥 1. GERAR E SALVAR NO FIREBASE
function gerarTemperatura() {
  let temperaturaValor = Math.random() * (45 - 35) + 35;
  let valorFormatado = Number(temperaturaValor.toFixed(2));

  temperatura.innerText = valorFormatado;

  push(referencia, {
    valor: valorFormatado,
    timestamp: Date.now(),
  });
}

setInterval(gerarTemperatura, 5000);

// 🔥 2. LER DO FIREBASE (ESSA É A PARTE IMPORTANTE)
onChildAdded(referencia, (snapshot) => {
  const dado = snapshot.val();

  // adiciona no gráfico
  labels.push(new Date(dado.timestamp).toLocaleTimeString());
  dados.push(dado.valor);

  // limita tamanho (evita travar)
  if (labels.length > 10) {
    labels.shift();
    dados.shift();
  }

  grafico.update();
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("/service-worker.js")
    .then(() => console.log("PWA ativo"))
    .catch((err) => console.log("Erro SW:", err));
}

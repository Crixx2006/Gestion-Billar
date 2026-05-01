import { Mesa } from "./Mesa";
import { SistemaBillar } from "./SistemaBillar";

const sistemaBillar = new SistemaBillar();

const mesa1 = new Mesa(1);
const mesa2 = new Mesa(2);
const mesa3 = new Mesa(3);

sistemaBillar.registrarMesa(mesa1);
sistemaBillar.registrarMesa(mesa2);
sistemaBillar.registrarMesa(mesa3);

// Simulación
mesa1.iniciarUso();
mesa3.iniciarUso();

mesa1.finalizarUso();

// Mostrar datos ordenados
for (const mesa of sistemaBillar.mesas) {
  console.log("---------------------");
  console.log("Mesa:", mesa.id);
  console.log("Estado:", mesa.estado);
  console.log("Hora Inicio:", mesa.horaInicio);
  console.log("Hora Fin:", mesa.horaFin);
}
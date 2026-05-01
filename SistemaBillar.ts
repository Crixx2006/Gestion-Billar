import { Mesa } from "./Mesa";
export class SistemaBillar {

  // Lista de mesas
  mesas: Mesa[];
  // Constructor
  constructor() {
    this.mesas = [];
  }
  // Registrar mesa
  registrarMesa(mesa: Mesa): void {
  this.mesas.push(mesa);
 }
  // Mostrar mesas
  mostrarMesas(): void {
    // Pendiente
  }

  // Buscar mesa
  buscarMesa(id: number): Mesa | undefined {
    return undefined;
  }

  // Iniciar mesa
  iniciarMesa(id: number): void {
    // Pendiente
  }

  // Finalizar mesa
  finalizarMesa(id: number): void {
    // Pendiente
  }
}
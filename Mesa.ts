export class Mesa {

  id: number;
  estado: string;
  horaInicio: Date | null;
  horaFin: Date | null;

  constructor(id: number) {
    this.id = id;
    this.estado = "libre";
    this.horaInicio = null;
    this.horaFin = null;
  }

  iniciarUso(): void {
    this.estado = "ocupada";
    this.horaInicio = new Date();
  }

  finalizarUso(): void {
    this.estado = "libre";
    this.horaFin = new Date();
  }

  obtenerEstado(): string {
    return this.estado;
  }
}
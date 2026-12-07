import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


interface Registro {
  id: number;
  nombre: string;
  medida: number;
  tipo: string;
}

@Component({
  selector: 'app-herramientas',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './herramientas.html',
  styleUrl: './herramientas.css'
})
export class Herramientas {
  nombre = '';
  medida: number | null = null;
  tipo = '';
  mensajeError = '';
  siguienteId = 1;

  opciones: string[] = ["Carpintería", "Electricidad", "Mecánica", "Jardinería"];
  registros: Registro[] = [];

  registrar(): void {
    this.mensajeError = '';

    if (!this.nombre.trim()) {
      this.mensajeError = 'Ingrese el nombre correspondiente.';
      return;
    }

    if (this.medida === null || !Number.isFinite(Number(this.medida)) ||
        !Number.isInteger(Number(this.medida)) || Number(this.medida) < 0) {
      this.mensajeError = 'Ingrese un valor válido en horas acumuladas de uso.';
      return;
    }

    if (!this.tipo) {
      this.mensajeError = 'Seleccione una opción de área de uso.';
      return;
    }

    const nuevo: Registro = {
      id: this.siguienteId++,
      nombre: this.nombre.trim(),
      medida: Number(this.medida),
      tipo: this.tipo
    };

    this.registros.push(nuevo);
    this.nombre = '';
    this.medida = null;
    this.tipo = '';
  }

  eliminar(id: number): void {
    this.registros = this.registros.filter(registro => registro.id !== id);
  }

  get total(): number {
    return this.registros.length;
  }

  get cantidadAltos(): number {
    return this.registros.filter(registro => registro.medida >= 50).length;
  }

  get cantidadBajos(): number {
    return this.registros.filter(registro => registro.medida < 50).length;
  }
}

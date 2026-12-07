import { Component } from '@angular/core';

import { Vivero } from './vivero/vivero';
import { Culturales } from './culturales/culturales';
import { Reciclaje } from './reciclaje/reciclaje';
import { Herramientas } from './herramientas/herramientas';
import { Veterinaria } from './veterinaria/veterinaria';
import { Rutas } from './rutas/rutas';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Vivero,
    Culturales,
    Reciclaje,
    Herramientas,
    Veterinaria,
    Rutas
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  pagina = '';

  mostrar(nombre: string) {
    this.pagina = nombre;
  }
}
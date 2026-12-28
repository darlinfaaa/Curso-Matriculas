import { Component, Input } from '@angular/core'; // Importamos Component e Input, para recibir datos.

export interface Curso { // Definimos los datos que debe tener un curso.
  id: number; // Número que identifica al curso.
  nombre: string; // Nombre del curso.
  docente: string; // Nombre del docente.
  cupos: number; // Cantidad de cupos.
  icono: string; // Ícono del curso.
}

@Component({ // Configuramos el componente.
  selector: 'app-tarjeta-curso', // Nombre de la etiqueta para usar la tarjeta.
  imports: [], // No necesitamos otros componentes.
  templateUrl: './tarjeta-curso.html', // Archivo HTML de la tarjeta.
  styleUrl: './tarjeta-curso.css', // Archivo de estilos de la tarjeta.
})
export class TarjetaCurso { // Creamos la clase de la tarjeta.
  @Input({ required: true }) curso!: Curso; // Recibimos el curso que nos envía la lista.

  inscribirse() { // Creamos la función para inscribirse en el curso.
    if (this.curso.cupos > 0) { // Comprobamos que todavía haya cupos.
      this.curso.cupos--; // Restamos un cupo.
    }
  }
}

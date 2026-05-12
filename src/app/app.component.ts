import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  
  estado: 'pendiente' | 'cargando' | 'exito' = 'pendiente';

  
  elementos: string[] = [];

  // Datos simulados
  datos = [
    'Elemento 1',
    'Elemento 2',
    'Elemento 3',
    'Elemento 4',
    'Elemento 5'
  ];

  manejarBoton() {

    
    if (this.elementos.length > 0) {
      this.elementos = [];
      this.estado = 'pendiente';
      return;
    }

    
    this.estado = 'cargando';

  
    setTimeout(() => {
      this.elementos = [...this.datos];
      this.estado = 'exito';
    }, 2000);
  }
}
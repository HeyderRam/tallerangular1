import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Lista de Productos';
  today = new Date();

  productos: string[] = ['Laptop', 'Teléfono', 'Auriculares'];
  mostrarLista = true;
  nuevoProducto = '';

  toggleLista() {
    this.mostrarLista = !this.mostrarLista;
  }

  agregarProducto() {
    if (this.nuevoProducto.trim()) {
      this.productos.push(this.nuevoProducto);
      this.nuevoProducto = '';
    }
  }
}


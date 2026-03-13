import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';  // Solo necesario para ngModel

export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
}

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css']
})
export class ProductListComponent {
  // Arreglo de productos
  productos: Producto[] = [];
  productoEditando: Producto | null = null;

  // Variables del formulario
  nombreInput: string = '';
  descripcionInput: string = '';
  precioInput: number | null = null;

  // Constructor con datos de ejemplo
  constructor() {
    this.productos = [
      { id: 1, nombre: 'Laptop Gamer', descripcion: 'RTX 4060, 16GB RAM', precio: 15000 },
      { id: 2, nombre: 'Mouse Inalámbrico', descripcion: 'Ergonómico, 2.4GHz', precio: 350 },
      { id: 3, nombre: 'Teclado Mecánico', descripcion: 'Switch Red, RGB', precio: 1200 }
    ];
  }

  // Generar ID automático
  private generarId(): number {
    if (this.productos.length === 0) return 1;
    return Math.max(...this.productos.map(p => p.id)) + 1;
  }

  // GUARDAR (CREATE Y UPDATE)
  guardarProducto(): void {
    // Validación
    if (!this.nombreInput || !this.descripcionInput || !this.precioInput) {
      alert('Por favor, completa todos los campos');
      return;
    }

    if (this.productoEditando) {
      // MODO ACTUALIZACIÓN (UPDATE)
      const index = this.productos.findIndex(p => p.id === this.productoEditando!.id);
      if (index !== -1) {
        this.productos[index] = {
          id: this.productoEditando.id,
          nombre: this.nombreInput,
          descripcion: this.descripcionInput,
          precio: this.precioInput
        };
      }
      this.productoEditando = null;
    } else {
      // MODO CREACIÓN (CREATE)
      const nuevoProducto: Producto = {
        id: this.generarId(),
        nombre: this.nombreInput,
        descripcion: this.descripcionInput,
        precio: this.precioInput
      };
      this.productos.push(nuevoProducto);
    }

    // Limpiar formulario
    this.limpiarFormulario();
  }

  // EDITAR (cargar datos en el formulario)
  editarProducto(producto: Producto): void {
    this.productoEditando = producto;
    this.nombreInput = producto.nombre;
    this.descripcionInput = producto.descripcion;
    this.precioInput = producto.precio;
  }

  // ELIMINAR (DELETE)
  eliminarProducto(id: number): void {
    this.productos = this.productos.filter(producto => producto.id !== id);
    
    // Si estábamos editando el producto eliminado, cancelamos edición
    if (this.productoEditando?.id === id) {
      this.limpiarFormulario();
    }
  }

  // CANCELAR EDICIÓN
  cancelarEdicion(): void {
    this.limpiarFormulario();
  }

  // LIMPIAR FORMULARIO
  private limpiarFormulario(): void {
    this.nombreInput = '';
    this.descripcionInput = '';
    this.precioInput = null;
    this.productoEditando = null;
  }
}
import { Component, OnInit } from '@angular/core';
import { NgFor, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { FrutaService, Fruta } from '../servicios/fruta';

@Component({
  selector: 'app-frutas',
  standalone: true,
  imports: [NgFor, FormsModule, HttpClientModule, CommonModule],
  templateUrl: './frutas.html',
  styleUrl: './frutas.scss'
})
export class FrutasComponent implements OnInit {
  frutas: Fruta[] = [];
  nuevaFruta: Fruta = { nombre: '', precio: 0, stock: 0 };

  frutaEnEdicion: Fruta | null = null;
  frutaEditada: Fruta = { nombre: '', precio: 0, stock: 0 };

  mensaje: string = ''; // ✅ Mensaje temporal tras guardar

  constructor(private frutaService: FrutaService) {}

  ngOnInit(): void {
    this.cargarFrutas();
  }

  cargarFrutas() {
    this.frutaService.getFrutas().subscribe(data => this.frutas = data);
  }

  agregar() {
    if (this.nuevaFruta.nombre && this.nuevaFruta.precio > 0) {
      this.frutaService.agregarFruta(this.nuevaFruta).subscribe(() => {
        this.nuevaFruta = { nombre: '', precio: 0, stock: 0 };
        this.cargarFrutas();
        this.mensaje = '✅ Fruta agregada correctamente';
        setTimeout(() => this.mensaje = '', 3000);
      });
    }
  }

  eliminar(id: number) {
    this.frutaService.eliminarFruta(id).subscribe(() => {
      this.cargarFrutas();
      this.mensaje = '🗑️ Fruta eliminada';
      setTimeout(() => this.mensaje = '', 3000);
    });
  }

  calcularPrecioFinal(fruta: Fruta): number {
    if (!fruta.descuento) return fruta.precio;
    return +(fruta.precio * (1 - fruta.descuento / 100)).toFixed(2);
  }

  editar(fruta: Fruta) {
    console.log('🛠️ Editando fruta:', fruta); // ✅ Ayuda a depurar
    this.frutaEnEdicion = fruta;
    this.frutaEditada = { ...fruta }; // Copia segura
  }

  cancelarEdicion() {
    this.frutaEnEdicion = null;
  }

  guardarEdicion() {
    this.frutaService.actualizarFruta(this.frutaEditada).subscribe(() => {
      this.frutaEnEdicion = null;
      this.cargarFrutas();
      this.mensaje = '✅ Fruta actualizada correctamente';
      setTimeout(() => this.mensaje = '', 3000);
    });
  }
}

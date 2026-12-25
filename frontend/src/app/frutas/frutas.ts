import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';

import { Fruta, FrutaService } from '../servicios/fruta';

const PESOS = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
const POCAS = 10; // Desde esta cantidad para abajo se avisa que quedan pocas.

@Component({
  selector: 'app-frutas',
  imports: [FormsModule],
  templateUrl: './frutas.html',
  styleUrl: './frutas.scss',
})
export class FrutasComponent implements OnInit {
  private readonly frutaService = inject(FrutaService);

  frutas: Fruta[] = [];
  nuevaFruta = this.enBlanco();
  frutaEditada: Fruta | null = null;
  mensaje = '';
  error = '';

  ngOnInit(): void {
    this.cargarFrutas();
  }

  cargarFrutas(): void {
    this.frutaService.getFrutas().subscribe({
      next: (frutas) => {
        this.frutas = frutas;
        this.error = '';
      },
      error: () => (this.error = 'No hay conexión con el servidor. Enciende el backend y vuelve a intentar.'),
    });
  }

  agregar(): void {
    if (this.completa(this.nuevaFruta)) {
      this.guardar(this.frutaService.agregarFruta(this.nuevaFruta), `${this.nuevaFruta.nombre}: agregada`, () => {
        this.nuevaFruta = this.enBlanco();
      });
    }
  }

  editar(fruta: Fruta): void {
    this.frutaEditada = { ...fruta };
  }

  guardarEdicion(): void {
    if (this.frutaEditada && this.completa(this.frutaEditada)) {
      this.guardar(this.frutaService.actualizarFruta(this.frutaEditada), `${this.frutaEditada.nombre}: cambios guardados`, () => {
        this.frutaEditada = null;
      });
    }
  }

  eliminar(fruta: Fruta): void {
    if (confirm(`¿Eliminar ${fruta.nombre} del inventario?`)) {
      this.guardar(this.frutaService.eliminarFruta(fruta.id!), `${fruta.nombre}: eliminada`);
    }
  }

  calcularPrecioFinal(fruta: Fruta): number {
    return Math.round(fruta.precio * (1 - (fruta.descuento ?? 0) / 100));
  }

  pesos(valor: number): string {
    return PESOS.format(valor);
  }

  existencias(fruta: Fruta): 'agotada' | 'pocas' | 'bien' {
    return !fruta.stock ? 'agotada' : fruta.stock <= POCAS ? 'pocas' : 'bien';
  }

  get valorDelInventario(): number {
    return this.frutas.reduce((suma, fruta) => suma + this.calcularPrecioFinal(fruta) * (fruta.stock || 0), 0);
  }

  private guardar(peticion: Observable<unknown>, mensaje: string, alTerminar?: () => void): void {
    peticion.subscribe({
      next: () => {
        alTerminar?.();
        this.mensaje = mensaje;
        this.cargarFrutas();
      },
      error: () => (this.error = 'No se pudo guardar. Revisa que el backend esté encendido.'),
    });
  }

  private completa(fruta: Fruta): boolean {
    return !!fruta.nombre.trim() && (fruta.precio ?? 0) > 0;
  }

  private enBlanco(): Fruta {
    return { nombre: '', precio: null!, stock: null! };
  }
}

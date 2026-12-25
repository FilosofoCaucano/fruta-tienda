import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';

import { IDIOMAS, Idioma, REGION, TEXTOS, idiomaInicial, recordarIdioma } from '../idiomas';
import { Fruta, FrutaService } from '../servicios/fruta';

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

  readonly idiomas = IDIOMAS;
  idioma!: Idioma;
  t!: (typeof TEXTOS)[Idioma];
  private moneda!: Intl.NumberFormat;

  constructor() {
    this.hablar(idiomaInicial());
  }

  ngOnInit(): void {
    this.cargarFrutas();
  }

  hablar(idioma: Idioma): void {
    this.idioma = idioma;
    this.t = TEXTOS[idioma];
    this.moneda = new Intl.NumberFormat(REGION[idioma], { style: 'currency', currency: 'COP', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 });
    this.mensaje = this.error = '';
    document.documentElement.lang = REGION[idioma];
    document.title = this.t.titulo;
    recordarIdioma(idioma);
  }

  cargarFrutas(): void {
    this.frutaService.getFrutas().subscribe({
      next: (frutas) => {
        this.frutas = frutas;
        this.error = '';
      },
      error: () => (this.error = this.t.sinConexion),
    });
  }

  agregar(): void {
    if (this.completa(this.nuevaFruta)) {
      this.guardar(this.frutaService.agregarFruta(this.nuevaFruta), this.t.agregada(this.nuevaFruta.nombre), () => {
        this.nuevaFruta = this.enBlanco();
      });
    }
  }

  editar(fruta: Fruta): void {
    this.frutaEditada = { ...fruta };
  }

  guardarEdicion(): void {
    if (this.frutaEditada && this.completa(this.frutaEditada)) {
      this.guardar(this.frutaService.actualizarFruta(this.frutaEditada), this.t.guardada(this.frutaEditada.nombre), () => {
        this.frutaEditada = null;
      });
    }
  }

  eliminar(fruta: Fruta): void {
    if (confirm(this.t.confirmar(fruta.nombre))) {
      this.guardar(this.frutaService.eliminarFruta(fruta.id!), this.t.eliminada(fruta.nombre));
    }
  }

  calcularPrecioFinal(fruta: Fruta): number {
    return Math.round(fruta.precio * (1 - (fruta.descuento ?? 0) / 100));
  }

  pesos(valor: number): string {
    return this.moneda.format(valor);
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
      error: () => (this.error = this.t.sinGuardar),
    });
  }

  private completa(fruta: Fruta): boolean {
    return !!fruta.nombre.trim() && (fruta.precio ?? 0) > 0;
  }

  private enBlanco(): Fruta {
    return { nombre: '', precio: null!, stock: null! };
  }
}

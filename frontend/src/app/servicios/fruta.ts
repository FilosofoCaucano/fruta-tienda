import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Fruta {
  id?: number;
  nombre: string;
  precio: number;
  stock: number;
  descuento?: number; // nuevo
  bono?: string;      // nuevo
}


@Injectable({ providedIn: 'root' })
export class FrutaService {
  private apiUrl = 'http://localhost:8080/api/frutas';

  constructor(private http: HttpClient) {}

  getFrutas(): Observable<Fruta[]> {
    return this.http.get<Fruta[]>(this.apiUrl);
  }

  agregarFruta(fruta: Fruta): Observable<Fruta> {
    return this.http.post<Fruta>(this.apiUrl, fruta);
  }

  eliminarFruta(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  actualizarFruta(fruta: Fruta): Observable<Fruta> {
  return this.http.put<Fruta>(`${this.apiUrl}/${fruta.id}`, fruta);
  }

}

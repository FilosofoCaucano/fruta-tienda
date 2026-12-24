import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { Fruta, FrutaService } from './fruta';

const API = 'http://localhost:8080/api/frutas';

describe('FrutaService', () => {
  let service: FrutaService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(FrutaService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('lists the fruits', () => {
    const mango: Fruta = { id: 1, nombre: 'Mango', precio: 2000, stock: 10 };
    let result: Fruta[] = [];
    service.getFrutas().subscribe((fruits) => (result = fruits));

    http.expectOne({ method: 'GET', url: API }).flush([mango]);
    expect(result).toEqual([mango]);
  });

  it('edits and deletes by id', () => {
    service.actualizarFruta({ id: 7, nombre: 'Lulo', precio: 900, stock: 3 }).subscribe();
    const put = http.expectOne({ method: 'PUT', url: `${API}/7` });
    expect(put.request.body.nombre).toBe('Lulo');
    put.flush({});

    service.eliminarFruta(7).subscribe();
    http.expectOne({ method: 'DELETE', url: `${API}/7` }).flush(null);
  });
});

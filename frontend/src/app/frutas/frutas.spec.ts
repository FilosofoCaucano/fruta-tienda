import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { Fruta, FrutaService } from '../servicios/fruta';
import { FrutasComponent } from './frutas';

describe('FrutasComponent', () => {
  let fixture: ComponentFixture<FrutasComponent>;
  let component: FrutasComponent;
  let service: jasmine.SpyObj<FrutaService>;

  beforeEach(async () => {
    const fruits: Fruta[] = [
      { id: 1, nombre: 'Mango', precio: 2000, stock: 10, descuento: 25 },
      { id: 2, nombre: 'Lulo', precio: 900, stock: 3 },
    ];
    service = jasmine.createSpyObj<FrutaService>('FrutaService', [
      'getFrutas', 'agregarFruta', 'eliminarFruta', 'actualizarFruta',
    ]);
    service.getFrutas.and.returnValue(of(fruits));
    service.agregarFruta.and.callFake((fruit) => of(fruit));

    await TestBed.configureTestingModule({
      imports: [FrutasComponent],
      providers: [{ provide: FrutaService, useValue: service }],
    }).compileComponents();

    fixture = TestBed.createComponent(FrutasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('shows every fruit, with the discount applied', () => {
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelectorAll('li').length).toBe(2);
    expect(page.querySelector('.precio-descuento')?.textContent).toContain('1500');
    expect(component.calcularPrecioFinal({ nombre: 'Lulo', precio: 900, stock: 3 })).toBe(900);
  });

  it('only adds fruits that have a name and a price', () => {
    component.nuevaFruta = { nombre: '', precio: 0, stock: 0 };
    component.agregar();
    expect(service.agregarFruta).not.toHaveBeenCalled();

    component.nuevaFruta = { nombre: 'Mora', precio: 500, stock: 1 };
    component.agregar();
    expect(service.agregarFruta).toHaveBeenCalledTimes(1);
  });
});

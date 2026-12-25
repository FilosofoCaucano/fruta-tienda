import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';

import { Fruta, FrutaService } from '../servicios/fruta';
import { FrutasComponent } from './frutas';

describe('FrutasComponent', () => {
  let fixture: ComponentFixture<FrutasComponent>;
  let component: FrutasComponent;
  let service: jasmine.SpyObj<FrutaService>;

  beforeEach(async () => {
    localStorage.setItem('tienda-idioma', 'es');
    const fruits: Fruta[] = [
      { id: 1, nombre: 'Mango', precio: 2000, stock: 10, descuento: 25 },
      { id: 2, nombre: 'Lulo', precio: 900, stock: 3 },
    ];
    service = jasmine.createSpyObj<FrutaService>('FrutaService', [
      'getFrutas', 'agregarFruta', 'eliminarFruta', 'actualizarFruta',
    ]);
    service.getFrutas.and.returnValue(of(fruits));
    service.agregarFruta.and.callFake((fruit) => of(fruit));
    service.actualizarFruta.and.callFake((fruit) => of(fruit));
    service.eliminarFruta.and.returnValue(of(undefined));

    await TestBed.configureTestingModule({
      imports: [FrutasComponent],
      providers: [{ provide: FrutaService, useValue: service }],
    }).compileComponents();

    fixture = TestBed.createComponent(FrutasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  const page = () => fixture.nativeElement as HTMLElement;
  const click = (selector: string) => {
    (page().querySelector(selector) as HTMLButtonElement).click();
    fixture.detectChanges();
  };

  it('shows every fruit, with the discount applied', () => {
    expect(page().querySelectorAll('li').length).toBe(2);
    expect(page().querySelector('.precio')?.textContent).toContain('1.500');
    expect(component.calcularPrecioFinal({ nombre: 'Lulo', precio: 900, stock: 3 })).toBe(900);
  });

  it('warns when a fruit is running out and adds up the inventory', () => {
    expect(page().querySelector('.pocas')?.textContent).toContain('Quedan 10');
    expect(component.existencias({ nombre: 'Lulo', precio: 900, stock: 0 })).toBe('agotada');
    expect(component.valorDelInventario).toBe(1500 * 10 + 900 * 3);
  });

  it('edits a fruit without touching the list until it is saved', () => {
    click('[aria-label="Editar Mango"]');
    component.frutaEditada!.precio = 2500;
    expect(component.frutas[0].precio).toBe(2000);

    component.guardarEdicion();
    expect(service.actualizarFruta.calls.mostRecent().args[0].precio).toBe(2500);
    expect(component.frutaEditada).toBeNull();
  });

  it('asks before deleting', () => {
    const ask = spyOn(window, 'confirm').and.returnValue(false);
    click('[aria-label="Eliminar Mango"]');
    expect(service.eliminarFruta).not.toHaveBeenCalled();

    ask.and.returnValue(true);
    click('[aria-label="Eliminar Mango"]');
    expect(service.eliminarFruta).toHaveBeenCalledOnceWith(1);
  });

  it('says so when the API does not answer', () => {
    service.getFrutas.and.returnValue(throwError(() => new Error('offline')));
    component.cargarFrutas();
    fixture.detectChanges();
    expect(page().querySelector('[role=alert]')?.textContent).toContain('No hay conexión');
  });

  it('speaks Spanish, English and Portuguese, and remembers the choice', () => {
    const buttons = page().querySelectorAll<HTMLButtonElement>('.idiomas button');
    expect([...buttons].map((button) => button.textContent)).toEqual(['ES', 'EN', 'PT']);

    buttons[1].click();
    fixture.detectChanges();
    expect(page().querySelector('h1')?.textContent).toBe('Fruit shop');
    expect(page().querySelector('.pocas')?.textContent).toContain('10 left');
    expect(page().querySelector('.precio')?.textContent).toBe('$1,500');
    expect(document.documentElement.lang).toBe('en-US');

    buttons[2].click();
    fixture.detectChanges();
    expect(page().querySelector('[aria-label="Excluir Mango"]')).not.toBeNull();
    expect(localStorage.getItem('tienda-idioma')).toBe('pt');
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

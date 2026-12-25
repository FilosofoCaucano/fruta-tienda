/* Los textos de la tienda. TypeScript no deja compilar si a un idioma le falta alguno. */
const es = {
  titulo: 'Tienda de frutas',
  fruta: 'fruta', frutas: 'frutas', enInventario: 'en inventario',
  nueva: 'Nueva fruta', nombre: 'Nombre', precio: 'Precio', cantidad: 'Cantidad', descuento: 'Descuento (%)', promocion: 'Promoción',
  ejemploNombre: 'Maracuyá', ejemploPromocion: 'Lleva 3 y paga 2',
  agregar: 'Agregar fruta', inventario: 'Inventario', reintentar: 'Reintentar',
  guardar: 'Guardar', cancelar: 'Cancelar', editar: 'Editar', eliminar: 'Eliminar',
  agotada: 'Agotada', quedan: (n: number) => `Quedan ${n}`, disponibles: (n: number) => `${n} disponibles`,
  vacio: 'Todavía no hay frutas. Agrega la primera.',
  agregada: (fruta: string) => `${fruta}: agregada`,
  guardada: (fruta: string) => `${fruta}: cambios guardados`,
  eliminada: (fruta: string) => `${fruta}: eliminada`,
  confirmar: (fruta: string) => `¿Eliminar ${fruta} del inventario?`,
  sinConexion: 'No hay conexión con el servidor. Enciende el backend y vuelve a intentar.',
  sinGuardar: 'No se pudo guardar. Revisa que el backend esté encendido.',
};

type Textos = typeof es;

const en: Textos = {
  titulo: 'Fruit shop',
  fruta: 'fruit', frutas: 'fruits', enInventario: 'in stock',
  nueva: 'New fruit', nombre: 'Name', precio: 'Price', cantidad: 'Quantity', descuento: 'Discount (%)', promocion: 'Offer',
  ejemploNombre: 'Passion fruit', ejemploPromocion: 'Buy 2, get 1 free',
  agregar: 'Add fruit', inventario: 'Stock', reintentar: 'Try again',
  guardar: 'Save', cancelar: 'Cancel', editar: 'Edit', eliminar: 'Delete',
  agotada: 'Sold out', quedan: (n) => `${n} left`, disponibles: (n) => `${n} available`,
  vacio: 'No fruit yet. Add the first one.',
  agregada: (fruta) => `${fruta}: added`,
  guardada: (fruta) => `${fruta}: changes saved`,
  eliminada: (fruta) => `${fruta}: deleted`,
  confirmar: (fruta) => `Delete ${fruta} from the stock?`,
  sinConexion: 'The server is not answering. Start the backend and try again.',
  sinGuardar: 'It could not be saved. Check that the backend is running.',
};

const pt: Textos = {
  titulo: 'Loja de frutas',
  fruta: 'fruta', frutas: 'frutas', enInventario: 'em estoque',
  nueva: 'Nova fruta', nombre: 'Nome', precio: 'Preço', cantidad: 'Quantidade', descuento: 'Desconto (%)', promocion: 'Promoção',
  ejemploNombre: 'Maracujá', ejemploPromocion: 'Leve 3 e pague 2',
  agregar: 'Adicionar fruta', inventario: 'Estoque', reintentar: 'Tentar de novo',
  guardar: 'Salvar', cancelar: 'Cancelar', editar: 'Editar', eliminar: 'Excluir',
  agotada: 'Esgotada', quedan: (n) => `Restam ${n}`, disponibles: (n) => `${n} disponíveis`,
  vacio: 'Ainda não há frutas. Adicione a primeira.',
  agregada: (fruta) => `${fruta}: adicionada`,
  guardada: (fruta) => `${fruta}: alterações salvas`,
  eliminada: (fruta) => `${fruta}: excluída`,
  confirmar: (fruta) => `Excluir ${fruta} do estoque?`,
  sinConexion: 'O servidor não responde. Ligue o backend e tente de novo.',
  sinGuardar: 'Não foi possível salvar. Verifique se o backend está ligado.',
};

export const TEXTOS = { es, en, pt };
export type Idioma = keyof typeof TEXTOS;
export const IDIOMAS = Object.keys(TEXTOS) as Idioma[];
export const REGION: Record<Idioma, string> = { es: 'es-CO', en: 'en-US', pt: 'pt-BR' };

const GUARDADO = 'tienda-idioma';

/** El que se eligió la última vez; si no, el del navegador; si no es ninguno de los tres, inglés. */
export function idiomaInicial(): Idioma {
  const candidatos = [localStorage.getItem(GUARDADO), navigator.language.slice(0, 2), 'en'];
  return candidatos.find((codigo): codigo is Idioma => IDIOMAS.includes(codigo as Idioma))!;
}

export function recordarIdioma(idioma: Idioma): void {
  localStorage.setItem(GUARDADO, idioma);
}

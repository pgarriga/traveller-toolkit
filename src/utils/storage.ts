// El único sitio que toca `localStorage` directamente.
//
// Con las cookies bloqueadas, en algunos navegadores solo NOMBRAR `localStorage`
// ya lanza. Las preferencias se leen antes del primer pintado, así que ahí una
// excepción no costaba el tema guardado: costaba la aplicación entera.

export const readStorage = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

/** Si no se puede guardar, la sesión sigue funcionando en memoria. */
export const writeStorage = (key: string, value: string): void => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Modo privado, cuota llena o almacenamiento bloqueado.
  }
};

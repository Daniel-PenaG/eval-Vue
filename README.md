# Examen de Conocimientos Vue.js

Proyecto del examen técnico front-end: formulario con validaciones, tabla de usuarios y mapa.

## Cómo correrlo

```bash
cd examen-vuejs
npm install
npm run dev
```

Abre la URL que salga en la terminal (ej. `http://localhost:5173`).

## Qué cumple

1. **Formulario** con identificación y domicilio (como en el diseño del examen).
2. **Tabla** cargada al inicio con GET: `https://jsonplaceholder.typicode.com/users`
3. **Validaciones**
   - Nombre, apellidos, estado, delegación, colonia → solo letras
   - CURP y RFC → estructura correcta (mensaje si fallan)
   - Código postal y número exterior → 5 números
   - Número interior → alfanumérico máximo 10 (opcional)
4. **Popup**
   - Éxito: `Campos validados correctamente`
   - Error: `Existen campos por validar` + campos marcados en rojo
5. **POST** a `https://httpbin.org/post` con JSON:
   - `infoUsuario` → datos del cliente
   - `Domicilio` → datos de domicilio
6. **Extra:** mapa con lat/lng de cada usuario (Leaflet + OpenStreetMap)

## Datos de prueba (para guardar OK)

| Campo | Ejemplo |
|--------|---------|
| Nombre | Jorge |
| Primer apellido | Garcia |
| Segundo apellido | Lopez |
| CURP | GARC850101HDFRRN09 |
| RFC | GARC850101XXX |
| Código postal | 03100 |
| Calle | Av Insurgentes |
| Número exterior | 00123 |
| Número interior | A2 |
| Estado | Ciudad de México |
| Delegación | Benito Juarez |
| Colonia | Del Valle |

## Estructura

```
src/
  App.vue                 → formulario + tabla + popup
  components/
    MapaUsuarios.vue      → mapa (extra)
  utils/
    validaciones.js       → reglas de validación
  main.js
  style.css
```

## Tecnologías

- Vue 3 + Vite
- Axios (HTTP)
- Leaflet (mapa)

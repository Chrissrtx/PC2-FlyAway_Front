# Fly Away Frontend

SPA en React + TypeScript para la API de reserva de vuelos **Fly Away** (CS2031 Semana 14).

## Requisitos

- Node.js 18+
- Backend corriendo en `http://localhost:8080`

## Instalación

```bash
cd fly-away-frontend
npm install
```

## Desarrollo

```bash
npm run dev
```

La app estará disponible en `http://localhost:5173`.

> **CORS:** El backend de Spring Security bloquea peticiones cross-origin desde el navegador. En desarrollo, Vite reenvía `/auth`, `/users` y `/flights` a `http://localhost:8080`, así que no verás "Network Error" si usas `npm run dev`.

## Backend

En la carpeta del backend:

```bash
./mvnw spring-boot:run
```

> La base de datos H2 es en memoria: cada reinicio del backend borra usuarios, vuelos y reservas.

## Flujo de prueba manual

1. Registrar un usuario en `/register` (ej. contraseña `Password1`).
2. Iniciar sesión en `/login`.
3. Crear un vuelo de prueba con curl:

```bash
curl -X POST http://localhost:8080/flights/create \
  -H "Content-Type: application/json" \
  -d "{\"airlineName\":\"LATAM\",\"flightNumber\":\"LA123\",\"estDepartureTime\":\"2026-12-01T10:00:00Z\",\"estArrivalTime\":\"2026-12-01T14:00:00Z\",\"availableSeats\":100}"
```

4. Buscar vuelos en la página principal (`/`).
5. Reservar un vuelo autenticado.
6. Ver la reserva en `/bookings` y su detalle.

## Funcionalidades

- Registro y login con JWT en `localStorage`
- Búsqueda de vuelos por número, aerolínea y rango de fechas
- Reserva de vuelos (solo autenticado)
- Mis reservas con IDs persistidos en `localStorage`
- Detalle de reserva
- Rutas protegidas y cierre de sesión

## Build

```bash
npm run build
```

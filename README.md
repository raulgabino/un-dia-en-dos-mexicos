# Un Dia en Dos Mexicos

Una experiencia interactiva de scrollytelling que visualiza la desigualdad en Mexico a traves de los datos del libro *No Es Normal* de Viri Rios.

## Sobre el proyecto

La app sigue un dia en la vida de dos personajes ficticios — **Sofia** (decil 1, el 10% mas pobre) y **Rodrigo** (decil 10, el 10% mas rico) — para mostrar como la desigualdad se manifiesta en cada momento cotidiano: desde el desayuno hasta la hora de dormir.

Cada escena combina narrativa con visualizaciones de datos interactivas construidas con D3.js.

### Escenas

| Hora | Escena | Visualizacion |
|------|--------|---------------|
| 06:30 | Desayuno | Bar chart de sobreprecios por falta de competencia |
| 07:30 | Camino al trabajo | Waffle chart de gasto en transporte |
| 08:30 | Trabajo | Butterfly chart de informalidad por sector |
| 12:00 | La jornada | Scatter plot de productividad vs salarios |
| 14:00 | Hora de comer | Gap chart de perdida de bienestar por decil |
| 16:00 | El banco | Dual axis time series de inclusion financiera |
| 18:00 | La empresa | Bump chart de concentracion de mercado |
| 21:00 | Noche | Box plot de desigualdad salarial |

## Stack

- **Next.js 15** con App Router
- **D3.js** para visualizaciones
- **Framer Motion** para animaciones
- **react-scrollama** para scroll-driven storytelling
- **Tailwind CSS** para estilos

## Datos

Los datos provienen del repositorio abierto de [No Es Normal](https://github.com/Viri-Rios/NoEsNormal) con fuentes de ENIGH, CNBV, INEGI Censos Economicos y ENOE.

## Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Deploy

Desplegado en [Vercel](https://vercel.com).

## Creditos

- Datos y analisis: **Viri Rios** — *No Es Normal*
- Visualizacion e interactivo: Generado con [Claude Code](https://claude.ai/claude-code)

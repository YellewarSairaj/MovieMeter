# Movie Meter

Movie Meter is a Vue 3 + Vite app for searching a movie title and viewing details from the OMDb API, including plot and ratings.

## Tech Stack

- Vue 3
- Vite 5

## Prerequisites

- Node.js 18+ (Node 20/22 works)
- npm

## Install

```bash
npm install
```

## Run (Development)

```bash
npm run dev
```

Vite will print a local URL, usually:

- http://localhost:5173/

## Build

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Project Structure

```text
src/
	App.vue
	components/
		SearchBar.vue
		MovieCard.vue
		RatingBar.vue
		ErrorMessage.vue
	services/
		omdbApi.js
```

## API Notes

The OMDb API key is currently defined in `src/services/omdbApi.js`.

For production or shared environments, move the key to an environment variable and read it from `import.meta.env`.

## Troubleshooting

- If the dev server exits immediately in PowerShell, run `npx vite --host --debug` to see full startup logs.
- If port 5173 is busy, Vite will usually choose another port and print it in the terminal.

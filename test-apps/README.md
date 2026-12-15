# kv-designsystem/react test app

Frittstående React + TypeScript + Vite-app for å teste import og bruk av
komponenter fra det publiserte npm-pakken
[`@kv-designsystem/react`](https://www.npmjs.com/package/@kv-designsystem/react).

Appen har **ingen** lokale avhengigheter til resten av monorepoet — den
installerer designsystemet slik en ekstern forbruker ville gjort, via npm.

## Kjøre lokalt

```bash
cd test-apps
npm install
npm run dev
```

Åpne URL-en som skrives ut i terminalen (som regel http://localhost:5173).

Appen bruker `App` som felles mal for ConsentBanner, Header og Footer. Innholdet
i `<main>` kommer fra filen i `src/examples/` som er valgt med `?example=filnavn`.
Samtykkeknappene viser bare valget lokalt i testappen; ingenting sendes eller lagres.
Hver eksempelfil eksporterer en React-komponent som `default` og kan selv
kombinere flere komponenter. Uten parameter vises `tailwind.tsx`, som også
viser Card. Åpne `http://localhost:5173/?example=card` for bare Card-eksempelet.
For et nytt eksempel legger du til `src/examples/filnavn.tsx` og åpner
`?example=filnavn`. Ukjente eksempler gir en tydelig feil.

Bruk lenken i Tailwind-eksempelet for å slå Tailwind av og på. Du kan også åpne
`http://localhost:5173/?tailwind=1` direkte. Tailwind v4 og temaet fra
`@kv-designsystem/theme/tailwind` lastes bare når denne parameteren er satt,
slik at du kan sammenligne løsningen med og uten Tailwind i samme eksempel.
I Tailwind-modus lastes Tailwinds reset før designsystemets komponentstiler,
mens Tailwinds utilities lastes etterpå.

## Andre kommandoer

```bash
npm run build    # typecheck + produksjonsbygg
npm run preview  # forhåndsvis produksjonsbygget
npm run lint     # oxlint
```

# Content Configuration Guide (`CONTENT-CONFIGURATION.md`)

All wedding text, names, dates, addresses, and bilingual (English & Hindi) copy live in a single file:  
[`src/config/weddingData.ts`](./src/config/weddingData.ts)

## Editing Bilingual Text

Every translatable string uses the `{ en: '...', hi: '...' }` shape:

```ts
date: {
  en: '31 January 2027',
  hi: '31 जनवरी 2027',
}
```

## Common Updates

### 1. Editing the Wedding Venue
Open `src/config/weddingData.ts` and locate `venue`:

```ts
venueName: {
  en: 'Shagun Samrat Wedding Hall',
  hi: 'शगुन सम्राट वेडिंग हॉल',
},
```

### 2. Updating Ceremony Details or Timings
Locate `celebrations.ceremonies` in `src/config/weddingData.ts`. Each ceremony object contains `title`, `subtitle`, `date`, optional `time` / `extraTiming`, optional `venue`, and `description`.

### 3. Updating Family Details or Acknowledgements
Locate `families.groomFamily`, `families.brideFamily`, or `acknowledgements.groups` in `src/config/weddingData.ts`.

### 4. Sacred Sanskrit Shlokas
`WEDDING_DATA.sanskrit` holds:
- `ganeshaInvocation`: `॥ श्री गणेशाय नमः ॥`
- `nirvighnamShloka`: `॥ निर्विघ्नं कुरु देव, सर्व कार्येषु सर्वदा ॥`
- `sang`: `संग`
- `shubhVivah`: `शुभ विवाह`

These are shared across both English and Hindi views to preserve scriptural accuracy.

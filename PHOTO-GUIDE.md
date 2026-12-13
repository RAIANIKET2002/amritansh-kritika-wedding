# Photograph Management Guide (`PHOTO-GUIDE.md`)

All photographs are managed centrally in [`src/config/mediaConfig.ts`](./src/config/mediaConfig.ts).  
Until real photographs are added, the website renders antique-ivory & gold royal placeholders with **no broken-image icons**.

## Expected Format & Quality

- **Preferred format:** `.webp` (optimised for fast mobile loading). If you use `.jpg` or `.png`, update the matching file extension in `src/config/mediaConfig.ts`.
- **Portrait slots (`3:4`):** Recommended `1200 × 1600 px` (or `900 × 1200 px`). Keep faces centered in the upper third (`objectPosition: 'center top'`).
- **Landscape slots (`4:3`):** Recommended `1600 × 1200 px` (or `1200 × 900 px`).

## Exact Folder & Filename Mapping

### Couple (`public/assets/photos/`)
| Slot | Exact Path | Aspect Ratio |
| :--- | :--- | :--- |
| Groom Main Portrait | `public/assets/photos/groom/groom-main.webp` | Portrait (`3:4`) |
| Groom Secondary Portrait | `public/assets/photos/groom/groom-secondary.webp` | Portrait (`3:4`) |
| Bride Main Portrait | `public/assets/photos/bride/bride-main.webp` | Portrait (`3:4`) |
| Bride Secondary Portrait | `public/assets/photos/bride/bride-secondary.webp` | Portrait (`3:4`) |
| Couple Portrait (Optional) | `public/assets/photos/couple/couple-main.webp` | Landscape (`4:3`) |
| Wedding Venue | `public/assets/photos/couple/venue.webp` | Landscape (`4:3`) |

### Groom's Family (`public/assets/photos/groom-family/`)
| Slot | Exact Path | Aspect Ratio |
| :--- | :--- | :--- |
| Parents Together | `public/assets/photos/groom-family/parents.webp` | Landscape (`4:3`) |
| Father (Shri Arvind Kumar Rai) | `public/assets/photos/groom-family/father.webp` | Portrait (`3:4`) |
| Mother (Smt. Suman Rai) | `public/assets/photos/groom-family/mother.webp` | Portrait (`3:4`) |
| Grandparents | `public/assets/photos/groom-family/grandparents.webp` | Landscape (`4:3`) |
| Extended Family | `public/assets/photos/groom-family/extended-family.webp` | Landscape (`4:3`) |

### Bride's Family (`public/assets/photos/bride-family/`)
| Slot | Exact Path | Aspect Ratio |
| :--- | :--- | :--- |
| Parents Together | `public/assets/photos/bride-family/parents.webp` | Landscape (`4:3`) |
| Father (Shri Sanjay Rai) | `public/assets/photos/bride-family/father.webp` | Portrait (`3:4`) |
| Mother (Smt. Meera Rai) | `public/assets/photos/bride-family/mother.webp` | Portrait (`3:4`) |
| Grandparents | `public/assets/photos/bride-family/grandparents.webp` | Landscape (`4:3`) |
| Extended Family | `public/assets/photos/bride-family/extended-family.webp` | Landscape (`4:3`) |

### Wedding Celebrations (`public/assets/photos/events/`)
| Ceremony | Exact Path | Aspect Ratio |
| :--- | :--- | :--- |
| Tilak | `public/assets/photos/events/tilak/tilak-main.webp` | Landscape (`4:3`) |
| Barat | `public/assets/photos/events/barat/barat-main.webp` | Landscape (`4:3`) |
| Dwar Puja | `public/assets/photos/events/dwar-puja/dwar-puja-main.webp` | Landscape (`4:3`) |
| Jaimal | `public/assets/photos/events/jaimal/jaimal-main.webp` | Landscape (`4:3`) |
| Saat Phere | `public/assets/photos/events/saat-phere/saat-phere-main.webp` | Landscape (`4:3`) |
| Vidai | `public/assets/photos/events/vidai/vidai-main.webp` | Landscape (`4:3`) |

## How to Replace a Photograph

1. Export/convert your photograph to `.webp` (keeping file size ideally under 350 KB).
2. Place it at the exact path listed above (e.g. `public/assets/photos/bride/bride-main.webp`).
3. Refresh the browser — no code changes are required if using `.webp` with the documented filename.
4. To adjust face framing, update `objectPosition` (e.g. `'center 20%'`) in `src/config/mediaConfig.ts`.

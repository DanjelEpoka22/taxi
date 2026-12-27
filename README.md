# Taxi Luli

Faqe dygjuhëshe (shqip dhe anglisht) për një taksi me një shofer në Elbasan. Next.js 14 dhe Tailwind, pa Supabase. Faqja ndërtohet si skedarë statikë; vetëm paneli i shoferit përdor dy funksione të vogla Netlify.

## Ku ndryshon gjërat

| Çfarë | Ku |
| --- | --- |
| Rrugët, kilometrat, shëtitjet, vlerat fillestare | `lib/config.js` |
| Tekstet shqip dhe anglisht | `lib/i18n.js` |
| Mesazhi i WhatsApp-it | `lib/message.js` |
| Ngjyrat dhe stilet | `app/globals.css` |
| Çdo pjesë e faqes | `components/` |
| Hyrja dhe ruajtja e panelit | `netlify/functions/` |

## Fotot dhe videoja

Shto skedarin me këtë emër dhe bëj push. Kodi nuk preket.

- `public/images/makina.jpg`: foto e vërtetë e makinës, zëvendëson vizatimin.
- `public/images/galeria/`: çdo foto këtu shfaqet në një galeri. Pa foto, galeria nuk duket.
- `public/video/hero-bg.mp4`: videoja e hyrjes. Përdor vetëm video tënden ose të licencuar, pa zë, nën 5 MB. Ndrysho edhe `public/images/hero-poster.jpg`.

## Në kompjuter

Duhet Node.js 22.12 ose më i ri.

```bash
npm install
copy .env.example .env    # në Mac ose Linux: cp .env.example .env
npm run dev               # http://localhost:8888
```

Vendos fjalëkalimin te `.env` para komandës së fundit. Paneli hapet te `http://localhost:8888/shoferi/`. Me `npm run dev:next` punon vetëm faqja, jo paneli.

## Në Netlify

1. Importo repon nga GitHub. Cilësimet lexohen nga `netlify.toml`.
2. Shto variablën `DRIVER_PASSWORD` me një fjalëkalim të gjatë dhe bëj deploy përsëri.
3. Hap `/shoferi/`, hyr dhe ruaj numrin e vërtetë.

Pas lidhjes së një domaini, bëj deploy përsëri, që fotoja e linkut në WhatsApp dhe Facebook të marrë adresën e re.

Të dhënat e panelit ruhen te Netlify Blobs. Deploy preview-t përdorin të njëjtat të dhëna me faqen kryesore.

## Siguria

- Fjalëkalimi krahasohet në server dhe nuk ndodhet në kod.
- Sesioni është cookie `HttpOnly`, `Secure`, `SameSite=Strict`, i nënshkruar me HMAC. Kur ndryshon `DRIVER_PASSWORD`, mbyllen të gjitha sesionet.
- `/api/driver` lejon 20 kërkesa në minutë për çdo IP.

Shkronjat Space Grotesk dhe Inter janë me licencë SIL Open Font License 1.1. Kufiri në hartë vjen nga Natural Earth (domen publik).

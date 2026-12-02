# Logo

Built from the approved spec in `design.md`. Rebuild every PNG and the `.icns` with:

```
npm run export --prefix marketing/logo
```

(runs `scripts/export-logo.sh`: renders with resvg via `render.js`, packs the icon with `iconutil`).

## Files

| File | What |
|------|------|
| `logo.svg` | Master (same as the light version) |
| `logo-light.svg` | `#4A54E8` mark, transparent — for light backgrounds |
| `logo-dark.svg` | `#FFFFFF` mark, transparent — for dark backgrounds |
| `logo-small.svg` | Three bars only, for 64 / 32 / 16 px |
| `app-icon.svg` | macOS icon: white mark on a flat `#4A54E8` rounded tile |
| `AppIcon.icns` | macOS icon, built from the app-icon PNGs |
| `png/logo-light-{1024,512,256,128,64,32,16}.png` | Light |
| `png/logo-dark-{1024,512,256,128,64,32,16}.png` | Dark |
| `png/app-icon-{1024,512,256,128,64,32,16}.png` | App icon |
| `render.js`, `package.json`, `package-lock.json` | PNG renderer used by the export script |
| `design.md` | Design decisions and the build spec |
| `explorations/` | The four explored directions |

128 px and up use the full glyph. 64, 32 and 16 px use `logo-small.svg` (in the dark colour or on the icon tile where needed), as `design.md` says.

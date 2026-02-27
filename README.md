# Showroom Pro

Premium editorial car photography app scaffold in **React Native + NativeWind**.

## Included

- Global theme provider (`src/theme/ThemeProvider.tsx`) for consistent luxury styling.
- Functional modules:
  - `DashboardScreen`
  - `CaptureStudioScreen`
  - `BatchEditorScreen`
  - `GalleryPreviewScreen`
  - `ExportSuccessScreen`
- End-to-end in-app flow wiring in `App.tsx`:
  - Dashboard → Capture → Batch Editor → Gallery Preview → Export Success
  - Back navigation callbacks between modules
  - lightweight debug route switcher for quick QA of each screen

## Run

```bash
npm install
npm run start
```

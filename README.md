# Cartoon 3D Shorts (Cloud Render via GitHub Actions)

Remotion + Three.js project set up from the `cartoon-3d-short` skill so **all heavy rendering runs in GitHub Actions** (`ubuntu-latest`) instead of your local device.

## How to Render in the Cloud

Trigger the workflow from GitHub UI (**Actions → Render Cartoon 3D Short → Run workflow**) or via `gh` CLI:

### 1. Typecheck only (fast)
```bash
gh workflow run render.yml -f mode=typecheck
```

### 2. Render preview stills (default: frames 100, 400, 900 at 0.5 scale)
```bash
gh workflow run render.yml -f mode=stills -f composition=BridgeShort -f frames="100,400,900" -f scale=0.5
```

### 3. Render a short 5-second test video (frames 0-150 at 1080p)
```bash
gh workflow run render.yml -f mode=video -f composition=BridgeShort -f scale=1 -f frame_range="0-150"
```

### 4. Render full 2K video
```bash
gh workflow run render.yml -f mode=video -f composition=BridgeShort -f scale=1.3333
```

### 5. Download finished stills or MP4
```bash
gh run list --workflow=render.yml --limit 5
gh run download <RUN_ID> -D ./downloads
```

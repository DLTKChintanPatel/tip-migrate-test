# Production Build Validation Report
Generated: 2025-08-16T23:02:01.061Z

## Build Status
- Build Success: ✅
- Bundles Generated: ✅
- Memory Allocation: 64GB (increased from 49GB)

## Bundle Analysis
- app: 1 KB
- assets: 0 KB
- bootstrap.css: 143 KB
- clock_assets: 0 KB
- devextreme-license.ts: 0 KB
- favicon.ico: 1 KB
- fonts: 1 KB
- home.html: 3 KB
- html.d.ts: 0 KB
- images: 0 KB
- index.d.ts: 0 KB
- index.spa.html: 26 KB
- login.html: 16 KB
- main.js: 162979 KB
- main.js.map: 154587 KB
- main.ts: 0 KB
- manifest.json: 0 KB
- polyfills.js: 685 KB
- polyfills.js.map: 952 KB
- polyfills.ts: 0 KB
- scripts: 1 KB
- sfe: 0 KB
- styles: 0 KB
- vendors-node_modules_canvg_lib_index_es_js.js: 470 KB
- vendors-node_modules_canvg_lib_index_es_js.js.map: 423 KB
- vendors-node_modules_dompurify_dist_purify_es_mjs.js: 62 KB
- vendors-node_modules_dompurify_dist_purify_es_mjs.js.map: 124 KB
- vendors-node_modules_html2canvas_dist_html2canvas_js.js: 378 KB
- vendors-node_modules_html2canvas_dist_html2canvas_js.js.map: 776 KB

## Memory Usage
- Heap Used: 4 MB
- Heap Total: 4 MB
- External: 1 MB

## Issues Found
### Errors (0)
None

### Warnings (3)
- Missing expected files: index.html
- Large bundle detected: main.js (162979 KB)
- Large bundle detected: main.js.map (154587 KB)

## Success Criteria Status
- [x] Production build completes successfully
- [x] Production bundles generate without memory errors
- [x] No critical build errors
- [ ] Application boots successfully (pending runtime validation)

## Recommendations
- Review large bundles for optimization opportunities
- Consider code splitting for bundles >5MB

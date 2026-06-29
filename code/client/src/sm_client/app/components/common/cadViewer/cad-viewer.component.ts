import {
    Component, ElementRef, viewChild,
    signal, computed, input, output, effect, untracked,
    AfterViewInit, OnDestroy, NgZone, inject,
    ChangeDetectionStrategy
} from '@angular/core';
import { CommonModule } from '@angular/common';

export interface CadMeshEntry {
    mesh:  any;
    color: { r: number; g: number; b: number };
}

export interface CadPart {
    name:          string;
    meshRef?:      any;          // single mesh — STL / STEP / IGES
    meshRefs?:     CadMeshEntry[]; // grouped primitives with per-mesh colors — GLB / glTF
    originalColor: { r: number; g: number; b: number };
}

// Formats handled by Babylon.js built-in loaders vs occt-import-js WASM
const NATIVE_EXTS = ['stl', 'glb', 'gltf'];
const OCCT_EXTS   = ['stp', 'step', 'iges', 'igs'];

// WASM compiles once per browser session, not per file load
let occtPromise: Promise<any> | null = null;
function getOcct(): Promise<any> {
    if (!occtPromise) {
        occtPromise = import('occt-import-js').then(mod =>
            mod.default({ locateFile: () => 'assets/cad/occt-import-js.wasm' })
        );
    }
    return occtPromise;
}

@Component({
    selector: 'cad-viewer',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [CommonModule],
    templateUrl: './cad-viewer.component.html',
    styleUrls: ['./cad-viewer.component.css']
})
export class CadViewerComponent implements AfterViewInit, OnDestroy {

    fileUrl          = input<string>('assets/cad/wheel_assembly.glb');
    fileNameOverride = input<string>('');
    autoSelectPart   = input<string>('');
    showClose        = input<boolean>(true);   // hide the X when embedded inline
    closed           = output<void>();

    readonly loading  = signal(true);
    readonly error    = signal<string | null>(null);
    readonly fileName = computed(() =>
        this.fileNameOverride() || (this.fileUrl().split('/').pop() ?? this.fileUrl())
    );
    readonly parts            = signal<CadPart[]>([]);
    readonly selectedPartName = signal<string | null>(null);
    readonly hoveredPartName  = signal<string | null>(null);

    private canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('cadCanvas');
    private partsList = viewChild<ElementRef<HTMLUListElement>>('partsList');

    private engine:  any = null;
    private scene:   any = null;
    private Vector3: any = null;
    private Color3:  any = null;
    private ngZone = inject(NgZone);

    // Stored on load so resetView() can return to the fitted position, not world origin
    private initialCamRadius = 10;
    private initialCamTarget: any = null;

    // Cycles across parts when the CAD file has no color data
    private readonly METAL_PALETTE = [
        { r: 0.62, g: 0.63, b: 0.65 }, // stainless steel
        { r: 0.52, g: 0.53, b: 0.56 }, // cool gunmetal
        { r: 0.67, g: 0.65, b: 0.62 }, // warm aluminium
        { r: 0.55, g: 0.56, b: 0.59 }, // blue-steel
        { r: 0.48, g: 0.49, b: 0.51 }, // medium gray
        { r: 0.63, g: 0.61, b: 0.59 }, // titanium
        { r: 0.58, g: 0.58, b: 0.60 }, // neutral silver
        { r: 0.50, g: 0.51, b: 0.54 }, // slate steel
    ];
    private readonly COL_SELECTED = { r: 1.0, g: 0.55, b: 0.05 }; // amber

    // O(1) mesh → part lookup — avoids O(n) array scan on every pointer event
    private readonly partByMesh = new WeakMap<object, CadPart>();

    private downX = 0;
    private downY = 0;

    constructor() {
        // Auto-select a part by name once parts are loaded. selectPart() reads/writes
        // signals, so it MUST run untracked — otherwise this effect re-triggers itself
        // infinitely. The guard ensures we only select once per part name.
        effect(() => {
            const name  = this.autoSelectPart();
            const parts = this.parts();
            if (!name || !parts.length) return;
            if (this.autoSelectedName === name) return;
            const match = parts.find(p => p.name === name);
            if (!match) return;
            this.autoSelectedName = name;
            untracked(() => this.selectPart(match));
        });
    }
    private autoSelectedName = '';

    ngAfterViewInit(): void {
        // Pre-warm OCCT WASM in parallel for STEP/IGES
        if (OCCT_EXTS.some(ext => this.fileUrl().endsWith(ext))) getOcct();
        this.initViewer();
    }

    // ── public ────────────────────────────────────────────────────────────────

    resetView(): void {
        if (!this.scene) return;
        const cam = this.scene.activeCamera;
        if (!cam) return;
        //this.scene.stopAnimation(cam);
        cam.alpha  = -Math.PI / 2;
        cam.beta   = Math.PI / 3;
        cam.radius = this.initialCamRadius;
        cam.target = this.initialCamTarget ?? this.Vector3?.Zero();
    }

    selectPart(part: CadPart): void {
        const prev = this.selectedPartName();

        if (prev) {
            const p = this.parts().find(x => x.name === prev);
            if (p) this.applyColor(p, null); // null = restore each mesh's own original color
        }

        this.hoveredPartName.set(null);

        if (prev === part.name) { this.selectedPartName.set(null); return; }

        this.applyColor(part, this.COL_SELECTED);
        this.selectedPartName.set(part.name);
        //this.focusCameraOnPart(part.meshRef);

        // Scroll sidebar to the selected item by index after Angular updates the DOM
        const idx = this.parts().findIndex(p => p.name === part.name);
        setTimeout(() => {
            const list = this.partsList()?.nativeElement;
            if (list && idx >= 0) (list.children[idx] as HTMLElement)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        });
    }

    closeViewer(): void { this.closed.emit(); }

    private async focusCameraOnPart(mesh: any): Promise<void> {
        const cam = this.scene?.activeCamera;
        if (!cam) return;

        mesh.computeWorldMatrix(true);
        const bi = mesh.getBoundingInfo?.();
        if (!bi) return;

        const center = bi.boundingBox.centerWorld;
        const extend = bi.boundingBox.extendSizeWorld;
        const size   = Math.max(extend.x, extend.y, extend.z) * 2;
        if (size === 0) return;

        const { Animation } = await import('@babylonjs/core');

        this.scene.stopAnimation(cam);
        Animation.CreateAndStartAnimation('focusTarget', cam, 'target', 60, 25, cam.target.clone(), center, 0);
        Animation.CreateAndStartAnimation('focusRadius', cam, 'radius', 60, 25, cam.radius, size * 2.5, 0);
    }

    // ── private ───────────────────────────────────────────────────────────────

    private setError(msg: string): void {
        this.error.set(msg);
        this.loading.set(false);
    }

    /** Apply color to all meshes in a part.
     *  Pass col=null to restore each primitive's own original color. */
    private applyColor(part: CadPart, col: { r: number; g: number; b: number } | null): void {
        if (part.meshRefs) {
            part.meshRefs.forEach(entry => this.setMeshColor(entry.mesh, col ?? entry.color));
        } else if (part.meshRef) {
            this.setMeshColor(part.meshRef, col ?? part.originalColor);
        }
    }

    /** Handles both PBRMaterial (albedoColor) and StandardMaterial (diffuseColor) */
    private setMeshColor(mesh: any, col: { r: number; g: number; b: number }): void {
        if (!mesh?.material || !this.Color3) return;
        const c3 = new this.Color3(col.r, col.g, col.b);
        if ('albedoColor' in mesh.material) mesh.material.albedoColor  = c3;
        else                                mesh.material.diffuseColor = c3;
    }

    private pickAt(clientX: number, clientY: number): any {
        const canvas = this.canvasRef().nativeElement;
        const r  = canvas.getBoundingClientRect();
        // canvas.width is physical pixels; r.width is CSS pixels — multiply to match Babylon's physical-pixel viewport
        return this.scene?.pick((clientX - r.left) * (canvas.width / r.width), (clientY - r.top) * (canvas.height / r.height));
    }

    private async initViewer(): Promise<void> {
        try {
            const url = this.fileUrl();

            const {
                Engine, Scene, ArcRotateCamera,
                HemisphericLight, DirectionalLight,
                Vector3, Color3, Color4,
                DefaultRenderingPipeline,
            } = await import('@babylonjs/core');

            this.Vector3 = Vector3;
            this.Color3  = Color3;

            const canvas = this.canvasRef().nativeElement;

            this.engine = new Engine(canvas, true, { antialias: true, adaptToDeviceRatio: true });
            this.scene  = new Scene(this.engine);
            this.scene.clearColor = new Color4(0.933, 0.937, 0.945, 1); // #eef0f1

            const camera = new ArcRotateCamera('cam', -Math.PI / 2, Math.PI / 3, 10, Vector3.Zero(), this.scene);
            camera.attachControl(canvas, true);
            camera.wheelDeltaPercentage = 0.01; // % of current radius per tick — scale-independent zoom
            camera.inertia              = 0.85;
            camera.panningInertia       = 0.9;

            // Studio 3-point lighting: key (warm main), fill (cool opposite), rim (back separation)
            const key  = new DirectionalLight('key',  new Vector3(-1, -2, -1), this.scene);
            key.intensity = 1.6;
            key.diffuse   = new Color3(1.0, 0.98, 0.95);

            const fill = new DirectionalLight('fill', new Vector3(1, 0.5, 1), this.scene);
            fill.intensity = 0.75;
            fill.diffuse   = new Color3(0.85, 0.90, 1.0);

            const rim  = new DirectionalLight('rim',  new Vector3(0, 1, 2), this.scene);
            rim.intensity = 0.5;

            // Hemisphere fills underside so no surface is ever fully black
            const hemi = new HemisphericLight('hemi', new Vector3(0, 1, 0), this.scene);
            hemi.intensity   = 0.7;
            hemi.diffuse     = new Color3(0.95, 0.95, 1.0);
            hemi.groundColor = new Color3(0.7,  0.7,  0.75);

            // FXAA off — hardware MSAA (antialias:true) already smooths edges without motion ghosting
            const pipeline = new DefaultRenderingPipeline('main', true, this.scene, [camera]);
            pipeline.fxaaEnabled                        = false;
            pipeline.imageProcessingEnabled             = true;
            pipeline.imageProcessing.toneMappingEnabled = true;
            pipeline.imageProcessing.toneMappingType    = 2; // Reinhard — softer than ACES, less midtone crush
            pipeline.imageProcessing.exposure           = 1.5;
            pipeline.imageProcessing.contrast           = 1.05;

            // Hover uses Babylon's built-in scene pointer — runs once per render frame, not at mouse poll rate
            this.scene.onPointerMove = (_evt: any, pick: any) => {
                if (_evt.buttons !== 0) return;
                const name = pick?.hit ? (this.partByMesh.get(pick.pickedMesh)?.name ?? null) : null;
                if (name !== this.hoveredPartName()) this.hoveredPartName.set(name);
            };

            canvas.addEventListener('pointerdown', this.onPointerDown);
            canvas.addEventListener('pointerup',   this.onPointerUp);
            canvas.addEventListener('wheel',       this.onWheel, { passive: false });
            window.addEventListener('resize',      this.onResize);

            // Run Babylon's render loop OUTSIDE Angular's zone. Otherwise every rAF frame
            // (~60/sec) triggers a full app change-detection cycle — which, on top of the
            // heavy RI criteria grid, saturates the main thread and freezes the tab.
            this.ngZone.runOutsideAngular(() => {
                this.engine.runRenderLoop(() => this.scene.render());
            });

            const ext = this.fileName().split('.').pop()?.toLowerCase() ?? '';
            if (NATIVE_EXTS.includes(ext))    await this.loadNative(url, ext);
            else if (OCCT_EXTS.includes(ext)) await this.loadOcct(url, ext);
            else                              this.setError(`Unsupported format: .${ext}`);

        } catch (e: any) {
            this.setError('Failed to initialise viewer: ' + e?.message);
        }
    }

    /** STL / GLB / glTF — loaded directly by Babylon.js, no conversion needed */
    private async loadNative(url: string, ext: string): Promise<void> {
        try {
            const { SceneLoader } = await import('@babylonjs/core');
            if (ext === 'stl') await import('@babylonjs/loaders/STL');
            else               await import('@babylonjs/loaders/glTF');

            // For GLB/GLTF: parse the file spec ourselves to build a reliable
            // meshIndex → nodeName map. Babylon's internal naming/parent chain
            // varies by version and cannot be relied on for grouping.
            const meshIndexToNodeName = (ext === 'glb' || ext === 'gltf')
                ? await this.buildGltfMeshNodeMap(url, ext)
                : null;

            // Blob URLs must not be split — Babylon can't reconstruct them from dir+UUID.
            const isBlob = url.startsWith('blob:');
            const dir    = isBlob ? '' : url.substring(0, url.lastIndexOf('/') + 1);
            const file   = isBlob ? url : url.substring(url.lastIndexOf('/') + 1);
            await SceneLoader.AppendAsync(dir, file, this.scene, undefined, '.' + ext);

            const groupMap  = meshIndexToNodeName ? new Map<string, CadPart>() : null;
            const nodeNames = meshIndexToNodeName ? new Set(meshIndexToNodeName.values()) : null;
            const loaded: CadPart[] = [];
            let paletteIdx = 0;

            (this.scene.meshes as any[])
                .filter(m => m.getTotalVertices() > 0)
                .forEach((m, i) => {
                    m.isPickable = true;
                    // Clone per mesh so each primitive keeps its own colour and highlighting
                    // is isolated. (The freeze that prompted merging was the auto-select loop,
                    // not material cloning — so per-mesh colours are safe to keep.)
                    if (m.material) m.material = m.material.clone(`mat_clone_${i}`);

                    const dc = m.material?.albedoColor ?? m.material?.diffuseColor;
                    const meshColor = dc
                        ? { r: dc.r, g: dc.g, b: dc.b }
                        : { ...this.METAL_PALETTE[paletteIdx % this.METAL_PALETTE.length] };

                    if (groupMap && meshIndexToNodeName) {
                        const stripped  = m.name.replace(/_primitive\d+$/, '');
                        const groupName = nodeNames!.has(stripped) ? stripped : (m.parent?.name || m.name || m.id);

                        if (!groupMap.has(groupName)) {
                            paletteIdx++;
                            groupMap.set(groupName, { name: groupName, meshRefs: [], originalColor: meshColor });
                            loaded.push(groupMap.get(groupName)!);
                        }
                        const part = groupMap.get(groupName)!;
                        part.meshRefs!.push({ mesh: m, color: meshColor });
                        this.partByMesh.set(m, part);
                    } else {
                        paletteIdx++;
                        const part: CadPart = { name: m.name || m.id, meshRefs: [{ mesh: m, color: meshColor }], originalColor: meshColor };
                        this.partByMesh.set(m, part);
                        loaded.push(part);
                    }
                });

            this.parts.set(loaded);
            this.loading.set(false);   // signal write auto-triggers change detection (Angular 20)
            this.fitCameraToScene();
        } catch (e: any) {
            this.setError('Failed to load model: ' + e?.message);
        }
    }

    /** Fetch the GLB/GLTF file and return a map of nodeIndex → nodeName
     *  for every GLTF node that has a mesh (i.e. is a real part, not a group). */
    private async buildGltfMeshNodeMap(url: string, ext: string): Promise<Map<number, string>> {
        const map = new Map<number, string>();
        try {
            let buf: ArrayBuffer;
            if (url.startsWith('data:')) {
                // Data URI — decode base64 directly, no fetch needed
                const base64 = url.split(',')[1];
                const binary = atob(base64);
                const bytes  = new Uint8Array(binary.length);
                for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
                buf = bytes.buffer;
            } else {
                const res = await fetch(url);
                if (!res.ok) return map;
                buf = await res.arrayBuffer();
            }

            let gltf: any;
            if (ext === 'glb') {
                const view = new DataView(buf);
                const jsonLen = view.getUint32(12, true);
                gltf = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jsonLen)));
            } else {
                gltf = JSON.parse(new TextDecoder().decode(buf));
            }

            (gltf.nodes ?? []).forEach((node: any, idx: number) => {
                if (node.mesh !== undefined) map.set(idx, node.name ?? `Node_${idx}`);
            });
        } catch { /* silently ignore — fallback grouping handles it */ }
        return map;
    }

    /** STEP / IGES — parsed by Open CASCADE WASM, tessellated into PBR meshes */
    private async loadOcct(url: string, ext: string): Promise<void> {
        try {
            const { Mesh, VertexData, PBRMaterial, Color3 } = await import('@babylonjs/core');

            // WASM init and file fetch run in parallel — biggest load time saving
            const [occt, response] = await Promise.all([getOcct(), fetch(url)]);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const uint8 = new Uint8Array(await response.arrayBuffer());

            const result = (ext === 'iges' || ext === 'igs')
                ? occt.ReadIgesFile(uint8, null)
                : occt.ReadStepFile(uint8, null);
            if (!result?.success) throw new Error('OCCT failed to parse file');

            const loadedParts: CadPart[] = [];

            result.meshes.forEach((m: any, idx: number) => {
                if (!m?.attributes?.position?.array) return;

                const bMesh  = new Mesh(m.name || `Part_${idx + 1}`, this.scene);
                const vd     = new VertexData();
                // Typed arrays passed directly — no copy, preserves GPU upload efficiency
                vd.positions = m.attributes.position.array as Float32Array;
                vd.normals   = m.attributes.normal?.array  as Float32Array ?? null;
                vd.indices   = m.index?.array              as Uint32Array  ?? null;
                vd.applyToMesh(bMesh);

                // Use file color if non-black; IGES may return 0-100 percentage — normalize if so
                const raw     = m.color;
                const c       = raw && (raw.r > 1 || raw.g > 1 || raw.b > 1)
                    ? { r: raw.r / 100, g: raw.g / 100, b: raw.b / 100 }
                    : raw;
                const baseCol = (c && (c.r > 0.02 || c.g > 0.02 || c.b > 0.02))
                    ? c : this.METAL_PALETTE[idx % this.METAL_PALETTE.length];

                const mat                = new PBRMaterial(`mat_${idx}`, this.scene);
                mat.albedoColor          = new Color3(baseCol.r, baseCol.g, baseCol.b);
                mat.metallic             = 0.35;
                mat.roughness            = 0.55;
                mat.environmentIntensity = 0.6;
                bMesh.material           = mat;

                const part: CadPart = {
                    name:          bMesh.name,
                    meshRef:       bMesh,
                    originalColor: { r: baseCol.r, g: baseCol.g, b: baseCol.b },
                };
                this.partByMesh.set(bMesh, part);
                loadedParts.push(part);
            });

            if (!loadedParts.length) throw new Error('No geometry found in file');

            this.parts.set(loadedParts);
            this.loading.set(false);
            this.fitCameraToScene();

        } catch (e: any) {
            this.setError('Failed to parse file: ' + e?.message);
        }
    }

    /** Fits camera to the bounding box of all meshes.
     *  minZ/maxZ ratio must stay tight — a wide ratio loses depth buffer precision and causes z-fighting. */
    private fitCameraToScene(): void {
        if (!this.scene?.activeCamera || !this.Vector3) return;
        const meshes = this.scene.meshes as any[];
        if (!meshes.length) return;

        let minX =  Infinity, minY =  Infinity, minZ =  Infinity;
        let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;

        for (const m of meshes) {
            m.computeWorldMatrix(true);
            const bi = m.getBoundingInfo?.();
            if (!bi) continue;
            const { minimumWorld: mn, maximumWorld: mx } = bi.boundingBox;
            if (mn.x < minX) minX = mn.x;  if (mx.x > maxX) maxX = mx.x;
            if (mn.y < minY) minY = mn.y;  if (mx.y > maxY) maxY = mx.y;
            if (mn.z < minZ) minZ = mn.z;  if (mx.z > maxZ) maxZ = mx.z;
        }

        const size   = Math.max(maxX - minX, maxY - minY, maxZ - minZ);
        const target = new this.Vector3((minX + maxX) / 2, (minY + maxY) / 2, (minZ + maxZ) / 2);
        const radius = size * 1.6;

        this.initialCamRadius = radius;
        this.initialCamTarget = target;

        const cam            = this.scene.activeCamera;
        cam.target           = target;
        cam.radius           = radius;
        cam.lowerRadiusLimit = size * 0.05;
        cam.upperRadiusLimit = size * 10;
        cam.minZ             = size * 0.001; // \
        cam.maxZ             = size * 100;   //  ratio ~100k:1 — within 24-bit depth precision
    }

    // ── event handlers ────────────────────────────────────────────────────────

    private readonly onPointerDown = (evt: PointerEvent): void => {
        if (evt.button !== 0) return;
        this.downX = evt.clientX; this.downY = evt.clientY;
    };

    private readonly onPointerUp = (evt: PointerEvent): void => {
        if (evt.button !== 0) return;
        const dx = evt.clientX - this.downX, dy = evt.clientY - this.downY;
        if (dx * dx + dy * dy > 25) return; // >5 px movement = drag, not a click
        const pick = this.pickAt(evt.clientX, evt.clientY);
        if (pick?.hit && pick.pickedMesh) {
            const hit = this.partByMesh.get(pick.pickedMesh);
            if (hit) this.selectPart(hit);
        }
    };

    private readonly onResize = (): void => this.engine?.resize();
    private readonly onWheel  = (e: Event): void => e.preventDefault();

    ngOnDestroy(): void {
        const canvas = this.canvasRef().nativeElement;
        if (this.scene) this.scene.onPointerMove = null;
        window.removeEventListener('resize',      this.onResize);
        canvas.removeEventListener('wheel',       this.onWheel);
        canvas.removeEventListener('pointerdown', this.onPointerDown);
        canvas.removeEventListener('pointerup',   this.onPointerUp);
        this.engine?.dispose();
    }
}

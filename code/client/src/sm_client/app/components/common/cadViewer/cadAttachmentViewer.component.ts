import { Component, ChangeDetectionStrategy, input, signal, effect, untracked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CadViewerComponent } from './cad-viewer.component';
import { CadCacheService } from './cadCache.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

/**
 * Self-contained, isolated host for the 3D CAD viewer driven by an attachment group.
 *
 * WHY a separate OnPush component: when the viewer is embedded directly in a heavy
 * screen (e.g. the RI criteria grid), that screen's constant change-detection thrashes
 * the viewer and Babylon never settles ("keeps loading"). Hosting it here — exactly as
 * the attachment bar does — isolates it: this component only re-renders when ITS OWN
 * inputs/signals change, so the parent grid's CD storms can't disrupt the 3D load.
 *
 * Auto-loads whenever `attachmentGrp` changes: fetches metadata (no binary), and if the
 * visible attachment is a .glb, streams the binary and shows it in an overlay.
 */
@Component({
    selector: 'cad-attachment-viewer',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [CommonModule, CadViewerComponent],
    template: `
        @if (cadUrl()) {
            <!-- Inline: fills the host (the visible-attachment panel), no dialog/overlay -->
            <cad-viewer
                [fileUrl]="cadUrl()!"
                [fileNameOverride]="cadName()"
                [autoSelectPart]="partName()"
                [showClose]="false"
                style="display:block; width:100%; height:100%;"
            ></cad-viewer>
        }
    `,
    styles: [':host { display:block; width:100%; height:100%; }']
})
export class CadAttachmentViewerComponent {
    moduleType    = input<string>('RI');
    businessUnit  = input<string>('');
    attachmentGrp = input<number>(0);
    partName      = input<string>('');

    readonly cadUrl  = signal<string | null>(null);
    readonly cadName = signal<string>('');

    private loadingGrp: number | null = null;
    private token = 0;
    private lastGrp = -1;

    constructor(private angularDataService: AngularDataService,
                private cadCache: CadCacheService) {
        effect(() => {
            const grp = this.attachmentGrp();   // tracked — the only trigger
            const bu  = this.businessUnit();     // tracked
            // The parent's bound value can briefly flicker to 0 during the host grid's
            // change detection (selectedCriteria momentarily empty). Ignore 0 entirely and
            // only react to a NEW truthy group — so 257→0→257 collapses to a single load
            // and never causes a remount loop. (Close is via the viewer's own X button.)
            if (!grp || grp === this.lastGrp) return;
            this.lastGrp = grp;
            // untracked: load() reads/writes signals — keep them out of this effect's
            // dependency graph so they can't re-trigger it.
            untracked(() => this.load(grp, bu));
        });
    }

    private async load(grp: number, bu: string) {
        if (!grp || !bu) { this.cadUrl.set(null); return; }

        const mod = this.moduleType();
        if (this.loadingGrp === grp) return;

        const t = ++this.token;
        this.loadingGrp = grp;
        this.cadUrl.set(null);
        try {
            const base = this.angularDataService.getBaseApiUrl();
            const meta = { moduleType: mod, rStatus: 'A', businessUnit: bu, atSn: 0, atRev: 0, attachmentGrp: grp };
            const list: any[] = await fetch(base + 'getAttachmentMeta', {
                method: 'PUT', credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(meta)
            }).then(r => r.json());

            const glb = (list || []).find(a => (a?.filename ?? '').toLowerCase().endsWith('.glb'));
            if (!glb) { this.loadingGrp = null; return; }
            if (t !== this.token) return;          // a newer group started loading

            // Cache identifier = file name. Same-named model (any group) reuses the blob,
            // skipping the heavy download. The metadata call above is cheap (no binary).
            const cached = this.cadCache.get(glb.filename);
            if (cached) {
                this.loadingGrp = null;
                this.cadName.set(cached.filename);
                this.cadUrl.set(cached.url);
                return;
            }

            const form = new URLSearchParams({
                moduleType: mod, atSn: String(glb.atSn ?? 0), atRev: String(glb.atRev ?? 0),
                businessUnit: String(glb.businessUnit ?? bu), dmsn: '0', docRev: '', dmsnBusinessUnit: ''
            });
            const res = await fetch(base + 'downloadAttachment', {
                method: 'POST', body: form, credentials: 'include',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
            });
            this.loadingGrp = null;
            if (!res.ok) return;

            const blob = await res.blob();
            if (t !== this.token) return;          // a newer group started loading
            const url = URL.createObjectURL(blob);
            this.cadCache.set(glb.filename, { url, filename: glb.filename });
            this.cadName.set(glb.filename);
            this.cadUrl.set(url);
        } catch {
            this.loadingGrp = null;
        }
    }
}

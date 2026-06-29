import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

/**
 * Shared GLB helpers for the CAD viewer feature — the single place that knows how to turn
 * a GLB attachment into data. Keeps GLB binary parsing out of feature screens (RI specific
 * criteria, etc.) so every consumer gets the same behaviour.
 */
@Injectable({ providedIn: 'root' })
export class CadGlbService {

    constructor(private angularDataService: AngularDataService) {}

    /**
     * Download a GLB attachment and return its part (node) names. Returns [] on any failure
     * so callers never have to handle errors.
     */
    async getPartNames(moduleType: string, attachment: any): Promise<string[]> {
        try {
            const buffer = await this.downloadGlb(moduleType, attachment);
            return buffer ? CadGlbService.parsePartNames(buffer) : [];
        } catch {
            return [];
        }
    }

    /**
     * Pure parser: extract the names of GLTF nodes that reference a mesh, from a binary GLB.
     * A "part" in the UI = a named GLTF node with a mesh.
     */
    static parsePartNames(buffer: ArrayBuffer): string[] {
        const view    = new DataView(buffer);
        const jsonLen = view.getUint32(12, true);
        const gltf    = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 20, jsonLen)));
        return (gltf.nodes ?? [])
            .filter((n: any) => n.mesh !== undefined && n.name)
            .map((n: any) => n.name as string);
    }

    /** Stream a GLB attachment's raw bytes via the standard download endpoint. */
    private async downloadGlb(moduleType: string, attachment: any): Promise<ArrayBuffer | null> {
        const baseUrl = this.angularDataService.getBaseApiUrl();
        const params  = new URLSearchParams();
        params.append('moduleType',       moduleType ?? 'RI');
        params.append('atSn',             String(attachment.atSn  ?? 0));
        params.append('atRev',            String(attachment.atRev ?? 0));
        params.append('businessUnit',     String(attachment.businessUnit     ?? ''));
        params.append('dmsn',             String(attachment.dmsn             ?? 0));
        params.append('docRev',           String(attachment.docRev           ?? ''));
        params.append('dmsnBusinessUnit', String(attachment.dmsnBusinessUnit ?? ''));

        const res = await fetch(baseUrl + 'downloadAttachment', {
            method: 'POST', body: params, credentials: 'include',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
        });
        return res.ok ? res.arrayBuffer() : null;
    }
}

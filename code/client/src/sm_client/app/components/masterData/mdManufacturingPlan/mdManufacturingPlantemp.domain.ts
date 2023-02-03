import { Injectable } from '@angular/core';
@Injectable({
    providedIn: 'root',
})

export class MdManufacturingPlanDomain {
    
    currentSelectedRecord? : any;

    // ifMfgPlanLatest() {
    //     let isLatest = false;
    //     if (this.currentSelectedRecord) {
    //         isLatest = this.currentSelectedRecord.planRevision == this.currentSelectedRecord.latestPlanRevision;
    //     }
    //     return isLatest;
    // }
}
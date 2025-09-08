import { Router } from '@angular/router';
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TmSetupDomain } from "./tmSetup.domain";
import { dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import * as lodash from 'lodash';

export class TmSetupCommonController extends BaseComponentController {
    domain: TmSetupDomain;

    constructor(name: string, tmSetupDomain: TmSetupDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, tmSetupDomain, tipSharedService, router);
        this.domain = tmSetupDomain;
        
        // Subscribe to record change/cancel/save events to ensure all tabs update properly
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {
            this.onRecordChangedOrSavedOrCanceled();
        });
    }
    
    // Method called when record is changed, saved, or canceled
    onRecordChangedOrSavedOrCanceled() {
        // Update displayed data from the domain's current selected record
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.revisionDate) {
            this.domain.currentSelectedRecord.revisionDateString = dateToFrmtDateDetailed(this.domain.currentSelectedRecord.revisionDate);
        }
        
        // Force Angular to detect changes and update view
        if (this['changeDetectorRef'] && typeof this['changeDetectorRef'].detectChanges === 'function') {
            this['changeDetectorRef'].detectChanges();
        }
    }

    detailedRevisionDate() {
        if (this.domain.currentSelectedRecord) {
            this.domain.currentSelectedRecord.revisionDateString = dateToFrmtDateDetailed(this.domain.currentSelectedRecord.revisionDate);
        }
    }

    navToValidationTab() {
        this.router.navigate(['/app/trainingmanagement/tmsetup/tmsetupvalidation']);
    }

    dataChanged() {
        this.domain.dataChanged = true;
        this.domain.saveDataDisable = false;
        this.domain.recordNotEditing = false;
        this.domain.dispatchEvent("RECORD_EDITABLE");
    }

    validateNumberLen(field) {
        if (field == 'Escalation' && lodash.get(this, "domain.currentSelectedRecord.escOverdue", null)) {
            console.log(this.domain.currentSelectedRecord.escOverdue, event);
            if (this.domain.currentSelectedRecord.escOverdue > 99999) {
                this.domain.currentSelectedRecord.escOverdue = 99999;
            } else if (this.domain.currentSelectedRecord.escOverdue < -99999) {
                this.domain.currentSelectedRecord.escOverdue = -99999;
            } 
        } 
        this.dataChanged();
    }

}
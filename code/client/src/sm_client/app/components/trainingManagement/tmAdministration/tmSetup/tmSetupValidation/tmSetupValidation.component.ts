import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TmSetupDomain } from '../tmSetup.domain';
import { TmSetupCommonController } from '../tmSetupCommon.controller';
import { TmSetupValidationService } from './tmSetupValidation.service';
import * as lodash from 'lodash';

@Component({
    selector: 'tm-setup-validation',
    templateUrl: './tmSetupValidation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
})
export class TmSetupValidation extends TmSetupCommonController implements OnInit, OnDestroy {
    tmSetupValidationService: TmSetupValidationService;
    domain: TmSetupDomain;
    validationTypes: string[];
    testInfoTypes: string[];
    vari: any;
    warningMessage: any;
    constructor(tmSetupValidationService: TmSetupValidationService, tmSetupDomain: TmSetupDomain, tipSharedService: TipSharedService, protected router: Router) {
    super('tmSetupValidation', tmSetupDomain, tipSharedService, router);

        this.tmSetupValidationService = tmSetupValidationService;
        this.domain = tmSetupDomain;
        this.angularDataService = tipSharedService.angularDataService;
    }
    ngOnInit(): void {
        super.onInit();
        this.validationTypes = [ 'O', 'L', 'V', 'N', 'D' ];
        this.testInfoTypes = [ 'N', 'M', 'P' ];

        if ( !this.vari ) {
            this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", (event) => {
                this.vari = this.angularDataService.returnLanguage();
            });
        }
        
        // Subscribe to record change events to ensure UI updates
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {
            // TODO: Fix hlog usage - $log.info("Validation tab received RECORD_CHANGED_OR_SAVED_OR_CANCELED event");
            // No need to do anything special, just ensure the component renders with current data
        });
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    cleanup(eventType, transitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                //, TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.currentSelectedRecord && this.domain.dataChanged && (!transitionInfo.goingToState.includes("tmsetup") || transitionInfo.goingToState.includes("tmsetuplist"))) {
                    this.warningMessage = this.getVariMessage("SAVE_DATA_WARNING");
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "tip:download":
                return false;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}

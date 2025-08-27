import { RouterModule } from '@angular/router';// LINT_TAG F6E1BCF5FD10823455AD0EB312B305D98BCFE1D58FA946061860B53BB7058E83
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { GSamplePlans } from 'src/sm_client/app/common/dataservice/domain/GSamplePlans.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { SampleMethodToSampleSizeDomain } from './sampleMethodToSampleSize.domain';
import { SampleMethodToSampleSizeService } from './sampleMethodToSampleSize.service';
import { SampleMethodToSampleSizeCommonController } from './sampleMethodToSampleSizeCommon.controller';

@Component({
    selector: 'sample-method-to-sample-size',
    templateUrl: './sampleMethodToSampleSize.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})
export class SampleMethodToSampleSize extends SampleMethodToSampleSizeCommonController implements OnInit, OnDestroy {
    domain: SampleMethodToSampleSizeDomain;
    sampleMethodToSampleSizeService: SampleMethodToSampleSizeService;

    constructor(sampleMethodToSampleSizeDomain: SampleMethodToSampleSizeDomain,
        tipSharedService: TipSharedService, sampleMethodToSampleSizeService: SampleMethodToSampleSizeService) {
        super('sampleMethodToSampleSize', sampleMethodToSampleSizeDomain, tipSharedService);
        this.domain = sampleMethodToSampleSizeDomain;
        this.sampleMethodToSampleSizeService = sampleMethodToSampleSizeService;

    }
    ngOnInit(): void {
        super.onInit();
        if(!this.tipSharedService.stateInfoService.getPreviousState().includes('app.codemaintenance.samplemethodtosamplesize')) {
            this.domain.clear();
        }

        this.setScreenAccess();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    setScreenAccess(): void {
        this.domain.screenReadOnly = true;
        this.validateUnAuthorizedAccess(this.domain.menuAccessKey, "NOT_AUTHORIZED");
        this.domain.accessType = this.userData && this.userData.menuAccessMap[this.domain.menuAccessKey]
            ? this.userData.menuAccessMap[this.domain.menuAccessKey].accessType : "N";
        if (this.domain.accessType == 'E') {
            this.domain.screenReadOnly = false;
        }
    }

    prevRecord(): void {
        if (!this.checkNavigationValidity()){
            return;
        }

        if (lodash.size(this.domain.currentSampleMethodListGridData) && this.domain.currentSelectedIndex > 0) {
            this.domain.currentSelectedIndex--;
            this.setRecord(this.domain.currentSampleMethodListGridData[this.domain.currentSelectedIndex]);
        }
    }

    nextRecord(): void {
        if (!this.checkNavigationValidity()){
            return;
        }

        if (lodash.size(this.domain.currentSampleMethodListGridData) && this.domain.currentSelectedIndex < this.domain.currentSampleMethodListGridData.length - 1) {
            this.domain.currentSelectedIndex++;
            this.setRecord(this.domain.currentSampleMethodListGridData[this.domain.currentSelectedIndex]);
        }
    }

    firstRecord(): void {
        if (!this.checkNavigationValidity()){
            return;
        }

        if (lodash.size(this.domain.currentSampleMethodListGridData)) {
            this.domain.currentSelectedIndex = 0;
            this.setRecord(this.domain.currentSampleMethodListGridData[this.domain.currentSelectedIndex]);
        }
    }

    lastRecord(): void {
        if (!this.checkNavigationValidity()){
            return;
        }

        if (lodash.size(this.domain.currentSampleMethodListGridData)) {
            this.domain.currentSelectedIndex = this.domain.currentSampleMethodListGridData.length - 1;
            this.setRecord(this.domain.currentSampleMethodListGridData[this.domain.currentSelectedIndex]);
        }
    }

    setRecord(record: GSamplePlans): void {
        this.domain.currentSelectedRecord = record;
        this.domain.originalSizeGridData = [];
        this.domain.currentSampleSizeIndex = 0;
        this.domain.currentSampleSizeRecord = null;
        this.domain.currentSampleMethodToSampleSizeGridResults = [];
        this.domain.dispatchEvent('SAMPLE_METHOD_RECORD_CHANGED');
    }

    allowNext(): boolean {
        return this.domain.saveDataDisable && this.domain.currentSampleMethodListGridData.length && this.domain.currentSelectedIndex != this.domain.currentSampleMethodListGridData.length - 1;
    }

    allowPrev(): boolean {
        return this.domain.saveDataDisable && this.domain.currentSampleMethodListGridData.length && this.domain.currentSelectedIndex > 0;
    }

    checkNavigationValidity(): boolean {
        if (this.domain.recordEdited) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING'), MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        let doLogout: boolean = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (!this.checkNavigationValidity() && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.getVariMessage('SAVE_DATA_WARNING');
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    doLogout = false;
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup(eventType);
                break;
            case "tip:logout":
                super.cleanup(eventType);
                doLogout = false;
                break;
        }
        return true;
    }
}

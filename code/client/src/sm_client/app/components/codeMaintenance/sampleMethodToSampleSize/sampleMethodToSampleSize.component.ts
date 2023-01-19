// LINT_TAG F6E1BCF5FD10823455AD0EB312B305D98BCFE1D58FA946061860B53BB7058E83
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import $log from 'hlog';
import { GSamplePlans } from 'src/sm_client/app/common/dataservice/domain/GSamplePlans.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { SampleMethodToSampleSizeDomain } from './sampleMethodToSampleSize.domain';
import { SampleMethodToSampleSizeService } from './sampleMethodToSampleSize.service';
import { SampleMethodToSampleSizeCommonController } from './sampleMethodToSampleSizeCommon.controller';

@Component({
    selector: 'sample-method-to-sample-size',
    templateUrl: './sampleMethodToSampleSize.html'
})
export class SampleMethodToSampleSize extends SampleMethodToSampleSizeCommonController implements OnInit, OnDestroy {
    domain: SampleMethodToSampleSizeDomain;
    sampleMethodToSampleSizeService: SampleMethodToSampleSizeService;
    vari: any[];

    constructor(sampleMethodToSampleSizeDomain: SampleMethodToSampleSizeDomain,
        tipSharedService: TipSharedService, sampleMethodToSampleSizeService: SampleMethodToSampleSizeService) {
        super('sampleMethodToSampleSize', sampleMethodToSampleSizeDomain, tipSharedService);
        this.domain = sampleMethodToSampleSizeDomain;
        this.sampleMethodToSampleSizeService = sampleMethodToSampleSizeService;
        this.vari = tipSharedService.angularDataService.returnLanguage();

        /* let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        }); */
    }
    ngOnInit(): void {
        super.onInit();
        if (!this.vari) {
            this.initLanguage();
        }
        if(!this.tipSharedService.stateInfoService.getPreviousState().includes('app.codemaintenance.samplemethodtosamplesize')) {
            this.domain.clear();
        }

        this.domain.screenReadOnly = true;
        this.validateUnAuthorizedAccess("MDfrmSampleMethodToSize953", "NOT_AUTHORIZED");
        if (this.domain.accessType == 'E') {
            this.domain.screenReadOnly = false;
        }
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    prevRecord() {
        if (!this.checkNavigationValidity()) return;

        if (this.domain.currentSampleMethodListGridData && this.domain.currentSampleMethodListGridData.length > 1 && this.domain.currentSelectedIndex > 0) {
            this.domain.currentSelectedIndex--;
            this.setRecord(this.domain.currentSampleMethodListGridData[this.domain.currentSelectedIndex]);
        }
    }

    nextRecord() {
        if (!this.checkNavigationValidity()) return;

        if (this.domain.currentSampleMethodListGridData && this.domain.currentSampleMethodListGridData.length > 1 && this.domain.currentSelectedIndex < this.domain.currentSampleMethodListGridData.length - 1) {
            this.domain.currentSelectedIndex++;
            this.setRecord(this.domain.currentSampleMethodListGridData[this.domain.currentSelectedIndex]);
        }
    }

    firstRecord() {
        if (!this.checkNavigationValidity()) return;

        if (this.domain.currentSampleMethodListGridData && this.domain.currentSampleMethodListGridData.length > 1) {
            this.domain.currentSelectedIndex = 0;
            this.setRecord(this.domain.currentSampleMethodListGridData[this.domain.currentSelectedIndex]);
        }
    }

    lastRecord() {
        if (!this.checkNavigationValidity()) return;

        if (this.domain.currentSampleMethodListGridData && this.domain.currentSampleMethodListGridData.length > 1) {
            this.domain.currentSelectedIndex = this.domain.currentSampleMethodListGridData.length - 1;
            this.setRecord(this.domain.currentSampleMethodListGridData[this.domain.currentSelectedIndex]);
        }
    }

    setRecord(record: GSamplePlans) {
        this.domain.currentSelectedRecord = record;
        this.domain.originalSizeGridData = [];
        this.domain.currentSampleSizeIndex = 0;
        this.domain.currentSampleSizeRecord = null;
        this.domain.currentSampleMethodToSampleSizeGridResults = [];
        this.domain.dispatchEvent('SAMPLE_METHOD_RECORD_CHANGED');
    }

    allowNext() {
        return this.domain.saveDataDisable && this.domain.currentSampleMethodListGridData.length && this.domain.currentSelectedIndex != this.domain.currentSampleMethodListGridData.length - 1;
    }

    allowPrev() {
        return this.domain.saveDataDisable && this.domain.currentSampleMethodListGridData.length && this.domain.currentSelectedIndex;
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    checkNavigationValidity() {
        if (this.domain.recordEdited) {
            this.tipSharedService.messageDialogBoxService.show(this.vari[0].PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        let doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (!this.checkNavigationValidity() && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    // return false;
                    doLogout = false;
                }
                // doLogout = false;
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

'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CauseCodeFormViewService } from './causeCodeFormView.service';
import { CauseCodeService } from '../causeCode.service';
import { CauseCodeDomain } from '../causeCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import * as lodash from 'lodash';
import { CauseCodeCommonController } from '../causeCodeCommon.controller';
import { GCauseCodes } from 'src/sm_client/app/common/dataservice/domain/gCauseCodes.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'defect-code-form-view',
    templateUrl: './causeCodeFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        TipTrimSpaceModule,
    ]
})
export class CauseCodeFormView extends CauseCodeCommonController implements OnInit, OnDestroy {
    causeCodeFormViewService: CauseCodeFormViewService;
    causeCodeService: CauseCodeService;
    angularDataService: AngularDataService;
    domain: CauseCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newCauseCodeRecord: any;
    record: GCauseCodes;
    vari: any[];

    constructor(causeCodeFormViewService: CauseCodeFormViewService, angularDataService: AngularDataService,
        causeCodeDomain: CauseCodeDomain, causeCodeService: CauseCodeService, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {

        super("causeCodeFormView", angularDataService, navigationService, causeCodeDomain, tipSharedService, router);
        
        this.causeCodeFormViewService = causeCodeFormViewService;
        this.causeCodeService = causeCodeService;
        this.domain = causeCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        } 
        if (this.domain.recordEdited) {
            this.changeRecordTo(this.getNewCauseCodeRecord());
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.setAccess();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });
        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, "VALIDATE_SAVE_DATA", () => {
            if (this.record.causeCode && this.record.causeCode != "") {
                this.domain.dispatchEvent('SAVE_DATA', this.record);
            } else {
                this.messageDialogBoxService.show(
                    this.getVariMessage(this.vari[0].ENTER_CAUSE_CODE), MESSAGE_DIALOG_BOX.OK);
            }
        });
        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });
        this.subscribeToEventQueueService(this.domain, "CREATE_DATA", () => {
            this.record = this.getNewCauseCodeRecord();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getNewCauseCodeRecord() {
        return {
            "businessUnit":         this.userData.businessUnit,
            "chargeV":              'F',
            "allowPortalView":      'F',
            "ncTrace":              'F',
            "ncTraceCauseScr":      'F',
            "caTrace":              'F',
            "chTrace":              'F',
            "appliesToFracas":      'F',
            "appliesToSpr":         'F',
            "resetSkipLot":         'F',
            "appliesToSampling":    'F',
            "updateSkipLotWca":     'F',
            "updateSkipLotWcl":     'F',
            "updateSkipLotCls":     'F',
            "costpointDisposition": 'C',
            "preventClosureIfUsed": 'N',
        };
    }

    changeRecordTo(record) {
        this.record = record ? lodash.cloneDeep(record) : {};
    }

    skipLotEdit(box) {
        if (box == "wca") {
            this.record.updateSkipLotWca = 'T';
            this.record.updateSkipLotWcl = 'F';
            this.record.updateSkipLotCls = 'F';
        }
        if (box == "wcl") {
            this.record.updateSkipLotWca = 'F';
            this.record.updateSkipLotWcl = 'T';
            this.record.updateSkipLotCls = 'F';
        }
        if (box == "cls") {
            this.record.updateSkipLotWca = 'F';
            this.record.updateSkipLotWcl = 'F';
            this.record.updateSkipLotCls = 'T';
        }
        this.domain.recordIsEdited();
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}


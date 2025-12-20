'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { DefectCodeFormViewService } from './defectCodeFormView.service';
import { DefectCodeDomain } from '../defectCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import * as lodash from 'lodash';
import { DefectCodeCommonController } from '../defectCodeCommon.controller';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'defect-code-form-view',
    templateUrl: './defectCodeFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
    ]
})
export class DefectCodeFormView extends DefectCodeCommonController implements OnInit, OnDestroy {
    defectCodeFormViewService: DefectCodeFormViewService;
    angularDataService: AngularDataService;
    domain: DefectCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newDefectCodeRecord: any;
    record: any;
    vari: any[];

    constructor(defectCodeFormViewService: DefectCodeFormViewService, angularDataService: AngularDataService,
        defectCodeDomain: DefectCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {

        super("defectCodeFormView", angularDataService, navigationService, defectCodeDomain, tipSharedService, router);
        
        this.defectCodeFormViewService = defectCodeFormViewService;
        this.domain = defectCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record = this.getNewDefectCodeRecord();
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
            if (this.record.defectCode && this.record.defectCode != "") {
                this.domain.dispatchEvent('SAVE_DATA', this.record);
            } else {
                this.messageDialogBoxService.show(
                    this.getVariMessage(this.vari[0].ENTER_DEFECT_CODE), MESSAGE_DIALOG_BOX.OK);
            }
        });
        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });
        this.subscribeToEventQueueService(this.domain, "CREATE_DATA", () => {
            this.record = this.getNewDefectCodeRecord();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getNewDefectCodeRecord() {
        return {
            "businessUnit":             this.userData.businessUnit,
                "appliesToSpr":             "F",
                "appliesToIp":              "F",
                "appliesToCh":              "F",
                "appliesToNc":              "F",
                "appliesToFracas":          "F",
                "excludeFromDpm":           "F",
                "appliesToSn":              "F",
                "forceFailChain":           "F",
                "forceNcCreation":          "F",
                "useForExcessiveRework":    "F",
                "useForExcessiveDelidding": "F",
                "forceCompDetails":         "F",
                "componentDefect":          "F",
                "assembly":                 "F",
                "operErrorDefect":          "F",
                "appliesToMtbfReporting":   "F",
        };
    }

    changeRecordTo(record) {
        this.record = record ? lodash.cloneDeep(record) : {};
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

'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { DefectLocationFormViewService } from './defectLocationFormView.service';
import { DefectLocationDomain } from '../defectLocation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import * as lodash from 'lodash';
import { DefectLocationCommonController } from '../defectLocationCommon.controller';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'defect-location-form-view',
    templateUrl: './defectLocationFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class DefectLocationFormView extends DefectLocationCommonController implements OnInit, OnDestroy {
    defectLocationFormViewService: DefectLocationFormViewService;
    angularDataService: AngularDataService;
    domain: DefectLocationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newDefectLocationRecord: any;
    record: any;
    vari: any[];

    constructor(defectLocationFormViewService: DefectLocationFormViewService, angularDataService: AngularDataService,
        defectLocationDomain: DefectLocationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {

        super("defectLocationFormView", angularDataService, navigationService, defectLocationDomain, tipSharedService, router);
        this.defectLocationFormViewService = defectLocationFormViewService;
        this.domain = defectLocationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        
        this.record = {};
        this.newDefectLocationRecord = {
            "businessUnit": this.userData.businessUnit,
            "appliesToCa":  "F",
            "appliesToIp":  "F",
            "appliesToNc":  "F",
            "appliesToRi":  "F",
            "appliesToSfe": "F",
        }

        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record = lodash.cloneDeep(this.newDefectLocationRecord);
        }

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, "VALIDATE_SAVE_DATA", () => {
            if (this.record.defectLocation && this.record.defectLocation != "") {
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
            this.record = lodash.cloneDeep(this.newDefectLocationRecord);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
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

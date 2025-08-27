// LINT_TAG 9228BBB1F949CB6A2C0043988B000FDA8B3187F956DF7135C1A67A7BBA848532
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TmJobTypeFormViewService } from './tmJobTypeFormView.service';
import { TmJobTypeDomain } from '../tmJobType.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import * as lodash from 'lodash';
import { TmJobTypeCommonController } from '../tmJobTypeCommon.controller';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../../../utils/dateUtils';
import { TmJobCode } from 'src/sm_client/app/common/dataservice/domain/tmJobCode.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
	selector: 'tm-job-type-form-view',
	templateUrl: './tmJobTypeFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
  })

  export class TmJobTypeFormView extends TmJobTypeCommonController implements OnInit, OnDestroy {
    tmJobTypeFormViewService: TmJobTypeFormViewService;
    domain: TmJobTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    record: TmJobCode;
    vari: any[];
    readOnly: boolean;
    segmentRecord: any;
    viewOnly: boolean;
    dataChanged: boolean;
    constructor(tmJobTypeFormViewService: TmJobTypeFormViewService,
        tmJobTypeDomain: TmJobTypeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("tmJobTypeFormView",tmJobTypeFormViewService, messageDialogBoxService,navigationService, tmJobTypeDomain, tipSharedService);
        this.tmJobTypeFormViewService = tmJobTypeFormViewService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = tmJobTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.setAccess();
        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        } else if(this.domain.newRecord && !this.record) {
            this.changeRecordTo(this.getNewTmJobCodeRecord());
        }

        if (this.domain.recordEdited) {
            this.record.businessUnit = this.userData.businessUnit;
        }
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
            this.vari = this.angularDataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            if (this.record.jobCode && this.record.jobCode != "") {
                this.saveData(this.record);
            } else {
                let warnningMessage = this.getVariMessage("ENTER_VALID_JOB_CODE");
                this.messageDialogBoxService.show(warnningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });
        this.subscribeToEventQueueService(this.domain, "CREATE_DATA", () => {
            this.changeRecordTo(this.getNewTmJobCodeRecord());
        });
        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });
    }

    getNewTmJobCodeRecord(): TmJobCode {
        return {
            businessUnit: this.userData.businessUnit,
            RStatus: 'A',
            jobCode: "",
            jobCodeDesc: ""
        }
    }

    changeRecordTo(record: TmJobCode) {
        this.record = lodash.cloneDeep(record);
        if (this.userData.menuAccessMap.TMfrmTMJobCode575 &&  this.userData.menuAccessMap.TMfrmTMJobCode575.accessType == 'E' && this.record && this.userData.businessUnit == this.record.businessUnit) {
            this.domain.viewOnly = false;
        } 
         else {
            this.domain.viewOnly = true;
        }
    }
    
    dateToFrmtDateDetailedWithoutAmPmValue(dateValue?: Date) {
        return dateToFrmtDateDetailedWithoutAmPm(dateValue);
    }

    cleanup(eventType, transitionInfo?) {
        switch (eventType) {
            case "stateChange":
                super.cleanup()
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

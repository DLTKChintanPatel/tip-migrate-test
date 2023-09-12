// LINT_TAG D9654274E40177285C6B02E897F56097514008B4D166E4D71B4701F63DB3323
'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { UIRouter } from '@uirouter/angular';
import { TmPersonnelClassFormViewService } from './tmPersonnelClassFormView.service';
import { TmPersonnelClassDomain } from '../tmPersonnelClass.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import lodash from 'lodash';
import { TmPersonnelClassCommonController } from '../tmPersonnelClassCommon.controller';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../../../utils/dateUtils';
import { TmPersonnelClass } from 'src/sm_client/app/common/dataservice/domain/tmPersonnelClass.model';

@Component({
	selector: 'tm-personnel-class-form-view',
	templateUrl: './tmPersonnelClassFormView.html'
  })
  export class TmPersonnelClassFormView extends TmPersonnelClassCommonController implements OnInit, OnDestroy {
    tmPersonnelClassFormViewService: TmPersonnelClassFormViewService;
    domain: TmPersonnelClassDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    record: TmPersonnelClass;
    vari: any[];
    readOnly: boolean;
    segmentRecord: any;
    viewOnly: boolean;
    dataChanged: boolean;
    constructor(tmPersonnelClassFormViewService: TmPersonnelClassFormViewService,
        tmPersonnelClassDomain: TmPersonnelClassDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("tmPersonnelClassFormView",tmPersonnelClassFormViewService, messageDialogBoxService,uiRouter, tmPersonnelClassDomain, tipSharedService);
        this.tmPersonnelClassFormViewService = tmPersonnelClassFormViewService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = tmPersonnelClassDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.record = {};
        this.setAccess();
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        } else if(this.domain.newRecord && !this.record) {
            this.changeRecordTo(this.getNewTmPersonnelClassRecord());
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
            if (this.record.personnelClass && this.record.personnelClass != "") {
                this.saveData(this.record);
            } else {
                let warnningMessage = this.getVariMessage("ENTER_VALID_PERSONNEL_CLASS");
                this.messageDialogBoxService.show(warnningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });
        this.subscribeToEventQueueService(this.domain, "CREATE_DATA", () => {
            this.changeRecordTo(this.getNewTmPersonnelClassRecord());
        });
        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });
    }

    getNewTmPersonnelClassRecord(): TmPersonnelClass {
        return {
            businessUnit: this.userData.businessUnit,
            RStatus: 'A',
            personnelClass: "",
            personnelClassDesc: ""
        }
    }

    changeRecordTo(record: TmPersonnelClass) {
        this.record = lodash.cloneDeep(record);
        if (this.userData.menuAccessMap.TMfrmTMPersonnelClass575 &&  this.userData.menuAccessMap.TMfrmTMPersonnelClass575.accessType == 'E' && this.record && this.userData.businessUnit == this.record.businessUnit) {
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

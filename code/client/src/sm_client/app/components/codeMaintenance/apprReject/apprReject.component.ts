// LINT_TAG F367C5F444C2840AC0C5419113D0AFF34711104A84C22355E1A5F4D459B1CE05
'use strict';
import { RouterModule } from '@angular/router';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// TODO: Fix hlog import - import $log from "hlog";
import { ApprRejectCommonController } from './apprRejectCommon.controller'
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import  { ApprRejectService } from './apprReject.service'
import  { ApprRejectDomain } from './apprReject.domain'
import * as lodash from 'lodash'
import { map } from 'rxjs/operators';

@Component({
	selector: 'appr-reject',
    templateUrl: './apprReject.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})
 export class ApprReject extends ApprRejectCommonController implements OnInit, OnDestroy {
   
    domain: ApprRejectDomain;
    angularDataService: AngularDataService;
    vari: any[];
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    userData: any;
    apprRejectService: ApprRejectService;
   
    constructor(apprRejectService: ApprRejectService, angularDataService: AngularDataService, apprRejectDomain: ApprRejectDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super('apprReject', angularDataService, navigationService, apprRejectDomain, tipSharedService);
        this.domain = apprRejectDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.apprRejectService = apprRejectService;
        this.vari = this.angularDataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        super.activate();
        super.setAccess();

        this.subscribeToEventQueueService(tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    triggerSave() {
        this.domain.dispatchEvent('SAVE_DATA');
    }

    cancelData() {
        if (this.domain.newRecord) {
            if (this.domain.currentSelectedRecord) {
                this.domain.saveCancel();
                this.domain.dispatchEvent('CANCEL_DATA');
            } else {
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        } else {
            this.domain.saveCancel();
            this.domain.dispatchEvent('CANCEL_DATA');
        }
    }

    createNewSegment() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.domain.dispatchEvent('CREATE_DATA');
    }

    triggerDelete() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteOrReactivateSegment("I");
            }
        });
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].APPROVAL_REJECTION_REASON);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteOrReactivateSegment("A");
            }
        });
 
    }

    deleteOrReactivateSegment(rStatus: string) {
        let params = {
            "isNew":          false,
            "apprReject":     this.domain.currentSelectedRecord,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };
        params.apprReject.rStatus = rStatus;

        this.angularDataService.updateSaveApprReject( params ).pipe(map(response => response.body))
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'apprReject: ', data );
                if ( data.message ) {
                    let warningMessage = this.getVariMessage(data.message);
                    warningMessage = warningMessage.replace("%1%", this.vari[0].APPROVAL_REJECTION_REASON);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                    if (index > -1) {
                        this.domain.originalGridData.splice(index, 1);
                    }
                    this.domain.currentGridDataResults.splice(this.domain.currentRecordIndex, 1);
                    if (this.domain.originalGridData.length > 0) {
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord = this.domain.currentGridDataResults[this.domain.currentRecordIndex];
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.currentGridDataResults[this.domain.currentRecordIndex];
                        }
                        this.domain.saveCancel();
                        this.domain.dispatchEvent('DELETE_DATA');
                    } else {
                        this.domain.currentSelectedRecord = {};
                        this.domain.saveCancel();
                        this.navToListTab();
                    }
                }
            } );
    }

    isRecordInactive() {
        return (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.rStatus == 'I');
    }

}


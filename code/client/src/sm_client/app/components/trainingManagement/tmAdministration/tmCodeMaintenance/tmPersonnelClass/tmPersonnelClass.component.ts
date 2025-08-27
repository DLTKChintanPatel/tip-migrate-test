// LINT_TAG 61B1054A412181A1EA0D30192D29E004E5AC9ECEE7D09283763777B0008BCE6
'use strict';

import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as lodash from 'lodash';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { TmPersonnelClassDomain } from './tmPersonnelClass.domain';
import {TmPersonnelClassService} from './tmPersonnelClass.service';
import { TmPersonnelClass } from 'src/sm_client/app/common/dataservice/domain/tmPersonnelClass.model';
import { TmPersonnelClassCommonController } from './tmPersonnelClassCommon.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { dateToFrmtDateDetailed } from '../../../../../utils/dateUtils';
import { NavigationService } from '../../../../../services/navigation.service';

@Component({
	selector: 'tm-personnel-class',
    templateUrl: './tmPersonnelClass.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class TmPersonnelClassComponent extends TmPersonnelClassCommonController implements OnInit, OnDestroy {
    tmPersonnelClassService: TmPersonnelClassService;
    vari: any[];
    domain: TmPersonnelClassDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    readOnly: boolean;
    constructor(tmPersonnelClassService: TmPersonnelClassService,
        tmPersonnelClassDomain: TmPersonnelClassDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("tmPersonnelClass", tmPersonnelClassService,messageDialogBoxService, navigationService, tmPersonnelClassDomain, tipSharedService);
        this.domain = tmPersonnelClassDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = tipSharedService.angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.tmPersonnelClassService = tmPersonnelClassService;
        this.vari = this.angularDataService.returnLanguage();
        this.setScreenAccess();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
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
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSegment();
            }
        });
    }

    deleteOrReactivateSegment(isReactivating: boolean) {
        let record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        record.dateRevised = dateToFrmtDateDetailed(record.dateRevised);
        let params = {
            "isNew":                false,
            "personnelClassRecord": record,
            "businessUnit":         this.userData.businessUnit,
            "reactivating":         isReactivating
        };
        params.personnelClassRecord.RStatus = (isReactivating) ? "A" : "I";
        this.tmPersonnelClassService.saveUpdateTmPersonnelClass( params )
        .subscribe( data => {
            // TODO: Fix hlog usage - $log.info( 'saveUpdateTmPersonnelClass: ', data );
            if ( data.message ) {
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let index = this.domain.originalGridData.indexOf(this.domain.currentGridResults[this.domain.currentRecordIndex]);
                if (index != -1) {
                    this.domain.originalGridData.splice(index, 1);
                }
                this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                if (this.domain.currentGridResults.length > 0) {
                    if (this.domain.currentRecordIndex == 0) {
                        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                    } else {
                        this.domain.currentRecordIndex--;
                        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                    }
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('DELETE_DATA');
                } else {
                    this.domain.currentSelectedRecord = null;
                    this.domain.saveCancel();
                    this.navToListTab();
                }
            }
        } );
    }

    deleteSegment() {
        this.deleteOrReactivateSegment(false);
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].PERSONNEL_CLASS);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSegment(true);
                }
            });
    }

    prevRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record: TmPersonnelClass) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.currentGridResults.length - 1 ) ) ? true : false;
    }

    disableSaveCancel(): boolean {
        return this.domain.screenIsViewOnly || this.domain.recordIsViewOnly || this.domain.saveDataDisable
            || (this.domain.newRecord == false && this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit);
    }

}

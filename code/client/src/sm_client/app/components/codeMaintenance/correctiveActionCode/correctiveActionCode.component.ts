import { RouterModule } from '@angular/router';'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// TODO: Fix hlog import - import $log from "hlog";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { CorrectiveActionCodeDomain } from './correctiveActionCode.domain';
import { CorrectiveActionCodeService } from './correctiveActionCode.service';
import { CorrectiveActionCodeCommonController } from './correctiveActionCodeCommon.controller';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'corrective-action-code',
    templateUrl: './correctiveActionCode.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],  })
export class CorrectiveActionCode extends CorrectiveActionCodeCommonController implements OnInit, OnDestroy {
    correctiveActionCodeService: CorrectiveActionCodeService;
    dataSerice: AngularDataService;
    domain: CorrectiveActionCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    
    constructor(correctiveActionCodeService: CorrectiveActionCodeService, angularDataService: AngularDataService, correctiveActionCodeDomain: CorrectiveActionCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super('correctiveActionCode', angularDataService, navigationService, correctiveActionCodeDomain, tipSharedService);
        this.correctiveActionCodeService = correctiveActionCodeService;
        this.angularDataService = angularDataService;
        this.domain = correctiveActionCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;

        this.domain.viewOnly = this.userData.menuAccessMap.MDfrmCorrectiveAction953.accessType == 'E' ? false : true;
        this.domain.businessUnit = this.userData.businessUnit;
    }

    ngOnInit(): void {
        super.onInit();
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
        let warningMessage = this.getVariMessage(this.vari[0].DELETE_RECORD_CONFIRM);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSegment();
                }
            });
    }

    deleteSegment() {
        let params = {
            "isNew":            false,
            "correctiveRecord": this.domain.currentSelectedRecord,
            "businessUnit":     this.userData.businessUnit,
            "isReactivating":   false
        };
        params.correctiveRecord.RStatus = "I";

        this.correctiveActionCodeService.saveUpdateCorrectiveActionCode( params ).toPromise()
            .then( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateCorrectiveActionCode: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message];
                    warningMessage = warningMessage.replace("%1%", this.vari[0].CORRECTIVE_ACTION_CODE);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].CORRECTIVE_ACTION_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "isNew":            false,
                        "correctiveRecord": this.domain.currentSelectedRecord,
                        "businessUnit":     this.userData.businessUnit,
                        "isReactivating":   true
                    };
                    params.correctiveRecord.RStatus = "A";

                    this.correctiveActionCodeService.saveUpdateCorrectiveActionCode( params ).toPromise()
                        .then( data => {
                            // TODO: Fix hlog usage - $log.info( 'saveUpdateCorrectiveActionCode: ', data );
                            if ( data.message ) {
                                params.correctiveRecord.RStatus = "I";
                                let warningMessage = this.vari[0][data.message];
                                warningMessage = warningMessage.replace("%1%", this.vari[0].CORRECTIVE_ACTION_CODE);
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.removeFromGrid();
                            }
                        } );
                }
            });
    }

    removeFromGrid() {
        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
        if (index != -1) {
            this.domain.originalGridData.splice(index, 1);
        }
        if (this.domain.gridDataResults.length > 0) {
            this.domain.gridDataResults.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
            }
            this.domain.currentSelectedRecord = this.domain.gridDataResults[this.domain.currentRecordIndex];
            this.domain.saveCancel();
            this.domain.dispatchEvent('DELETE_DATA');
        }
        if (this.domain.originalGridData.length == 0) {
            this.domain.currentSelectedRecord = null;
            this.domain.saveCancel();
            this.navToQueryTab();
        }
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < this.domain.gridDataResults.length - 1;
    }

    navToQueryTab() {
        this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.correctiveactioncode.correctiveactioncodequery')]));
    }
}// Missing CommonModule export

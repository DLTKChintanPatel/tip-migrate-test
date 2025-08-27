// LINT_TAG 78D57FBD34948B8BA1827B97BEEC649E6B2E97DCF1F3545F9DAE09A550C4B7E4
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { RouterModule } from '@angular/router';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {CauseCodeService} from './causeCode.service';
import {CauseCodeDomain} from './causeCode.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { CauseCodeCommonController } from './causeCodeCommon.controller';
import { CauseCodeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/causeCodeUpdateRequestDTO.model';
import { InterfaceProfileRequestDTO } from 'src/sm_client/app/common/dataservice/dto/interfaceProfileRequestDTO.model';

@Component({
	selector: 'cause-code',
    templateUrl: './causeCode.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})
export class CauseCode extends CauseCodeCommonController implements OnInit, OnDestroy{
    domain : CauseCodeDomain;
    angularDataService : AngularDataService;
    causeCodeService : CauseCodeService;
    vari : any[];
    messageDialogBoxService : MessageDialogBoxService;
    navigationService : NavigationService;

    constructor(causeCodeService: CauseCodeService, angularDataService: AngularDataService,
        causeCodeDomain: CauseCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("causeCode", angularDataService, navigationService, causeCodeDomain, tipSharedService);
        this.domain = causeCodeDomain;
        this.angularDataService = angularDataService;
        this.causeCodeService = causeCodeService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;

        if (!tipSharedService.stateInfoService.getPreviousState().includes("app.codemaintenance.causecode")) {
            this.domain.clear();
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.setAccess();
        this.domain.isDELTEKMrp = false;
        this.getMrpTypeListoforCurrentBU();
        this.validateUnAuthorizedAccess("MDfrmCause953", "NOT_AUTHORIZED");
        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", (data: any) => {
            this.saveData(data.payload);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    triggerSave() {
        this.domain.dispatchEvent('VALIDATE_SAVE_DATA');
    }

    saveData(record) {
        let params: CauseCodeUpdateRequestDTO = {
            "isNew":          this.domain.newRecord,
            "causeRecord":    record,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };

        this.causeCodeService.saveUpdateCauseCode( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'causeCode: ', data );
                if ( data.message ) {
                    let warningMessage = this.getVariMessage(data.message);
                    warningMessage = warningMessage.replace("%1%", this.getVariMessage(this.vari[0].CAUSE_CODE));
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let causeRecord = data.causeRecord;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(causeRecord);
                        this.domain.gridDataResults.push(causeRecord);
                        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, causeRecord);
                        }
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = causeRecord;
                    }
                    this.domain.currentSelectedRecord = causeRecord;
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('RECORD_CHANGED');
                }
            } );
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
        this.messageDialogBoxService.show(
            this.getVariMessage(this.vari[0].DELETE_RECORD_CONFIRM), MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.deleteSegment();
                    }
                });
    }
    deleteSegment() {
        let params: CauseCodeUpdateRequestDTO = {
            "isNew":          false,
            "causeRecord":    this.domain.currentSelectedRecord,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };
        params.causeRecord.RStatus = "I";

        this.causeCodeService.saveUpdateCauseCode( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'causeCode: ', data );
                if ( data.message ) {
                    let warningMessage = this.getVariMessage(data.message);
                    warningMessage = warningMessage.replace("%1%", this.getVariMessage(this.vari[0].CAUSE_CODE));
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].CAUSE_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params: CauseCodeUpdateRequestDTO = {
                        "isNew":          false,
                        "causeRecord":    this.domain.currentSelectedRecord,
                        "businessUnit":   this.userData.businessUnit,
                        "isReactivating": true
                    };
                    params.causeRecord.RStatus = "A";

                    this.causeCodeService.saveUpdateCauseCode( params )
                        .subscribe( data => {
                            // TODO: Fix hlog usage - $log.info( 'causeCode: ', data );
                            if ( data.message ) {
                                let warningMessage = this.getVariMessage(data.message);
                                warningMessage = warningMessage.replace("%1%", this.getVariMessage(this.vari[0].CAUSE_CODE));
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

    getMrpTypeListoforCurrentBU() {
        let params: InterfaceProfileRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };

        this.causeCodeService.getInterFaceProfile(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.isDELTEKMrp = data.interfaceProfileToBuDTO.find(x => x.mrpType == 'DELTEK') ? true : false;
            }
        });
    }
}

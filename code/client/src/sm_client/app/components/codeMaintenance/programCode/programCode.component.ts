import { RouterModule } from '@angular/router';// LINT_TAG 951C14430D46A56A5AFFDF6E829B3C6C371389972176C9E95B98900BA3BFF280
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import {ProgramCodeCommonController} from "./programCodeCommon.controller";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {Component, Inject, OnDestroy, OnInit} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import {ProgramCodeDomain} from "./programCode.domain";
import {ProgramCodeService} from "./programCode.service";
import {ProgramCodeUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/programCodeUpdateRequestDTO.model";

@Component({
    selector: 'program-code',
    templateUrl: './programCode.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],})

export class ProgramCode extends ProgramCodeCommonController implements OnInit, OnDestroy{
    programCodeService: ProgramCodeService;
    angularDataService: AngularDataService;
    domain: ProgramCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    vari: any[];
    constructor(programCodeService : ProgramCodeService, angularDataService: AngularDataService, navigationService : NavigationService,
                tipSharedService: TipSharedService, programCodeDomain: ProgramCodeDomain, messageDialogBoxService: MessageDialogBoxService) {
        super('programCode', angularDataService, navigationService, programCodeDomain, messageDialogBoxService, tipSharedService);
        this.programCodeService = programCodeService;
        this.angularDataService = angularDataService;
        this.domain = programCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
    }

    ngOnInit() {
        super.onInit();
        this.setAccess();
        this.domain.onBusinessUnitUpdated(this.userData);

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', (event: any) => {
            this.saveData(event.payload.record);
        })
    }

    ngOnDestroy() {
        super.onDestroy();
    }

    triggerSave() {
        this.domain.dispatchEvent('VALIDATE_SAVE_DATA');
    }

    saveData(record) {
        let params : ProgramCodeUpdateRequestDTO = {
            "isNew":          this.domain.newRecord,
            "programRecord":  record,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };

        this.programCodeService.saveUpdateProgramCode( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateProgramCode: ', data );
                if ( data.message ) {
                    let warningMessage = this.getVariMessage(data.message);
                    warningMessage = warningMessage.replace("%1%", this.getVariMessage('PROGRAM_CODE'));
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let programRecord = data.programRecord;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(programRecord);
                        this.domain.gridDataResults.push(programRecord);
                        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, programRecord);
                        }
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = programRecord;
                    }
                    this.domain.currentSelectedRecord = programRecord;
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
        this.warningMessage = this.getVariMessage("DELETE_RECORD_CONFIRM");
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSegment();
                }
            });
    }

    deleteSegment() {
        let params : ProgramCodeUpdateRequestDTO = {
            "isNew":          false,
            "programRecord":  this.domain.currentSelectedRecord,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };
        params.programRecord.RStatus = "I";

        this.programCodeService.saveUpdateProgramCode( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateProgramCode: ', data );
                if ( data.message ) {
                    let warningMessage = this.getVariMessage(data.message);
                    warningMessage = warningMessage.replace("%1%", this.getVariMessage('PROGRAM_CODE'));
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.getVariMessage("REACTIVATE_CONFIRMATION_MESSAGE");
        warningMessage = warningMessage.replace("%1%", this.getVariMessage('PROGRAM_CODE'));
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params : ProgramCodeUpdateRequestDTO = {
                        "isNew":          false,
                        "programRecord":  this.domain.currentSelectedRecord,
                        "businessUnit":   this.userData.businessUnit,
                        "isReactivating": true
                    };
                    params.programRecord.RStatus = "A";

                    this.programCodeService.saveUpdateProgramCode( params )
                        .subscribe( data => {
                            // TODO: Fix hlog usage - $log.info( 'saveUpdateProgramCode: ', data );
                            if ( data.message ) {
                                this.domain.currentSelectedRecord.RStatus = "I";
                                let warningMessage = this.getVariMessage(data.message);
                                warningMessage = warningMessage.replace("%1%", this.getVariMessage('PROGRAM_CODE'));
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
            this.navToListTab();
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
}

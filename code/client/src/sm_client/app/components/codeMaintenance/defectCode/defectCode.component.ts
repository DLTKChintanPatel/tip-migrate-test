import { RouterModule } from '@angular/router';// LINT_TAG B7E29A92042C148F7F3714D1E528D807057D909100E6AE1F8F4C7D365103EB8B
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {DefectCodeService} from './defectCode.service';
import {DefectCodeDomain} from './defectCode.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../components/common/enums-angular';
import { DefectCodeCommonController } from './defectCodeCommon.controller';
import { DefectCodeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defectCodeUpdateRequestDTO.model';

@Component({
	selector: 'defect-code',
    templateUrl: './defectCode.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],  })
export class DefectCode extends DefectCodeCommonController implements OnInit, OnDestroy{
    domain : DefectCodeDomain;
    angularDataService : AngularDataService;
    defectCodeService : DefectCodeService;
    vari : any[];
    messageDialogBoxService : MessageDialogBoxService;
    navigationService: NavigationService;

    constructor(defectCodeService: DefectCodeService, angularDataService: AngularDataService,
        defectCodeDomain: DefectCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("defectCode", angularDataService, navigationService, defectCodeDomain, tipSharedService);
        this.domain = defectCodeDomain;
        this.angularDataService = angularDataService;
        this.defectCodeService = defectCodeService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;

        if (!tipSharedService.stateInfoService.getPreviousState().includes("app.codemaintenance.defectcode")) {
            this.domain.clear();
        }
    }
    
    ngOnInit(): void {
        super.onInit();
        this.validateUnAuthorizedAccess("MDfrmDefect953", "NOT_AUTHORIZED");
        this.setAccess();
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

    saveData(record) {
        let params : DefectCodeUpdateRequestDTO = {
            "isNew":          this.domain.newRecord,
            "defectRecord":   record,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };

        this.defectCodeService.saveUpdateDefectCode( params )
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateDefectCode: ', data );
                if ( data.message ) {
                    let warningMessage = this.getVariMessage(data.message);
                    warningMessage = warningMessage.replace("%1%", this.getVariMessage(this.vari[0].DEFECT_CODE));
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    let defectRecord = data.defectRecord;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(defectRecord);
                        this.domain.gridDataResults.push(defectRecord);
                        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, defectRecord);
                        }
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = defectRecord;
                    }
                    this.domain.currentSelectedRecord = defectRecord;
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('RECORD_CHANGED');
                }
            } );
    }

    triggerDelete() {
        this.messageDialogBoxService.show(
            this.getVariMessage(this.vari[0].DELETE_RECORD_CONFIRM), MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if(response == this.enums.MESSAGE_DIALOG_BOX.YES) this.deleteSegment();
                });
    }

    deleteSegment() {
        let params : DefectCodeUpdateRequestDTO = {
            "isNew":          false,
            "defectRecord":   this.domain.currentSelectedRecord,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };
        params.defectRecord.RStatus = "I";

        this.defectCodeService.saveUpdateDefectCode( params )
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateDefectCode: ', data );
                if ( data.message ) {
                    params.defectRecord.RStatus = "A";
                    let warningMessage = this.getVariMessage(data.message);
                    warningMessage = warningMessage.replace("%1%", this.getVariMessage(this.vari[0].DEFECT_CODE));
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].DEFECT_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params : DefectCodeUpdateRequestDTO = {
                        "isNew":          false,
                        "defectRecord":   this.domain.currentSelectedRecord,
                        "businessUnit":   this.userData.businessUnit,
                        "isReactivating": true
                    };
                    params.defectRecord.RStatus = "A";

                    this.defectCodeService.saveUpdateDefectCode( params )
                        .subscribe(data => {
                            // TODO: Fix hlog usage - $log.info( 'saveUpdateDefectCode: ', data );
                            if ( data.message ) {
                                params.defectRecord.RStatus = "I";
                                let warningMessage = this.getVariMessage(data.message);
                                warningMessage = warningMessage.replace("%1%", this.getVariMessage(this.vari[0].DEFECT_CODE));
                                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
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

    allowPrev () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < this.domain.gridDataResults.length - 1;
    }
}

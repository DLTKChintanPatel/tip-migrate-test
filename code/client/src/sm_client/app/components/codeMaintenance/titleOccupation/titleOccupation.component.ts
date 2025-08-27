// LINT_TAG 93304E534D52869BDB477935E4D1A1C337A2358DFE7E2161FB968623756FBB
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
import {TitleOccupationService} from './titleOccupation.service';
import {TitleOccupationDomain} from './titleOccupation.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { TitleOccupationCommonController } from './titleOccupationCommon.controller';
import { SaveOrUpdateTitleOccupationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveOrUpdateTitleOccupationRequestDTO.model';

@Component({
	selector: 'title-occupation',
    templateUrl: './titleOccupation.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})
export class TitleOccupation extends TitleOccupationCommonController implements OnInit, OnDestroy{
    domain : TitleOccupationDomain;
    angularDataService : AngularDataService;
    titleOccupationService : TitleOccupationService;
    vari : any[];
    messageDialogBoxService : MessageDialogBoxService;
    navigationService : NavigationService;
    readOnly: boolean;

    constructor(titleOccupationService: TitleOccupationService, angularDataService: AngularDataService,
        titleOccupationDomain: TitleOccupationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("titleOccupation", angularDataService, navigationService, titleOccupationDomain, tipSharedService);
        this.domain = titleOccupationDomain;
        this.angularDataService = angularDataService;
        this.titleOccupationService = titleOccupationService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;

        if (!tipSharedService.stateInfoService.getPreviousState().includes("app.codemaintenance.titleoccupation")) {
            this.domain.clear();
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.readOnly = this.setAccess();
        this.validateUnAuthorizedAccess("ACfrmAcPersonnelTitle330", "NOT_AUTHORIZED");
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    // Navigation
    prevRecord() {
        if (this.domain.currentTitleOccupationGridResults && this.domain.currentTitleOccupationGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentTitleOccupationGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentTitleOccupationGridResults && this.domain.currentTitleOccupationGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentTitleOccupationGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentTitleOccupationGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentTitleOccupationGridResults && this.domain.currentTitleOccupationGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentTitleOccupationGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentTitleOccupationGridResults && this.domain.currentTitleOccupationGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentTitleOccupationGridResults.length - 1;
            this.setRecord(this.domain.currentTitleOccupationGridResults[this.domain.currentRecordIndex]);
        }
    }

    allowPrev () {
        return ( this.domain.currentTitleOccupationGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 );
    }

    allowNext () {
        return ( this.domain.currentTitleOccupationGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.currentTitleOccupationGridResults.length - 1 ) );
    }

    createNewTitleOccupation() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.domain.dispatchEvent('CREATE_TITLE_OCCUPATION');
    }

    deleteData() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRecord();
                }
            });
    }

    deleteRecord() {
        let rStatus = "I";
        let record = this.domain.currentSelectedTitleOccupationRecord;
        let params: SaveOrUpdateTitleOccupationRequestDTO = {
            "acPersonnelTitlePk": record.acPersonnelTitlePk,
            "personnelTitle":     record.personnelTitle,
            "personnelTitleDesc": record.personnelTitleDesc,
            "rStatus":            rStatus,
            "reactivate":         false
        };
        this.titleOccupationService.saveOrUpdateTitleOccupationData(params).subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    saveData() {
        this.domain.dispatchEvent('SAVE_DATA');
    }

    cancelData() {
        this.domain.dispatchEvent('CANCEL_CHANGES');
    }

    reactivateTitleOccupation() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].REPORTED_BY_OCCUPATION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    // this.domain.dispatchEvent('REACTIVATE_TITLE_OCCUPATION');
                    this.reactivateRecord(this.domain.currentSelectedTitleOccupationRecord, "A");
                }
            });
    }

    removeFromGrid() {
        let index = this.domain.titleOccupationGridData.findIndex(item => item.personnelTitle === this.domain.currentSelectedTitleOccupationRecord.personnelTitle);
        if (index != -1) {
            this.domain.titleOccupationGridData.splice(index, 1);
        }
        if (this.domain.currentTitleOccupationGridResults.length > 0) {
            this.domain.currentTitleOccupationGridResults.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
            }
            this.domain.currentSelectedTitleOccupationRecord = this.domain.currentTitleOccupationGridResults[this.domain.currentRecordIndex];
            this.domain.saveCancel();
            this.domain.dispatchEvent('TITLE_OCCUPATION_RECORD_CHANGED');
        }
        if (this.domain.titleOccupationGridData.length === 0) {
            this.domain.currentSelectedTitleOccupationRecord = null;
            this.domain.saveCancel();
            this.navToQueryTab();
        }
    }

    reactivateRecord(record, rStatus) {
        let params: SaveOrUpdateTitleOccupationRequestDTO = {
            "acPersonnelTitlePk": record.acPersonnelTitlePk,
            "personnelTitle":     record.personnelTitle,
            "personnelTitleDesc": record.personnelTitleDesc,
            "rStatus":            rStatus,
            "reactivate":         rStatus == "A"
        };
        this.titleOccupationService.saveOrUpdateTitleOccupationData(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                //DUPLICATE_RECORD_IN_OTHER_BU
                warningMessage = warningMessage.replace("%1%", this.vari[0].TITLE_OCCUPATION);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }
}

import { RouterModule } from '@angular/router';// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {SnProcessReportTypeService} from './snProcessReportType.service';
import {SnProcessReportTypeDomain} from './snProcessReportType.domain';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {SnProcessReportTypeCommonController} from "./snProcessReportTypeCommon.controller";
import {SnProcReportTypeSaveUpdateDeleteRequestDTO} from "src/sm_client/app/common/dataservice/dto/snProcReportTypeSaveUpdateDeleteRequestDTO.model";

@Component({
	selector: 'sn-process-report-type',
    templateUrl: './snProcessReportType.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,        FormsModule
    ],  })
export class SnProcessReportType extends SnProcessReportTypeCommonController implements OnInit, OnDestroy{
    snProcessReportTypeService: SnProcessReportTypeService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: SnProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    constructor(snProcessReportTypeService: SnProcessReportTypeService, angularDataService: AngularDataService,
                snProcessReportTypeDomain: SnProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("snProcessReportType", angularDataService, snProcessReportTypeDomain, messageDialogBoxService, navigationService, tipSharedService);

        this.domain = snProcessReportTypeDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.snProcessReportTypeService = snProcessReportTypeService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.setAccess();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    cancelData() {
        this.domain.saveCancel();
        this.setRecord(this.domain.currentSelectedRecord);
    }

    createNewSegment() {
        this.navToGeneralTab();
        this.domain.createRecord();
        this.domain.record = this.domain.getNewRecord(this.userData);
    }

    validateRecord() {
        let warningMessage = "";
        if (!this.domain.record.snRptType) {
            warningMessage = "PLEASE_ENTER_SN_REPORT_SETUP_TYPE";
        } else if (!this.domain.record.snRptTypeOrder) {
            warningMessage = "PLEASE_ENTER_A_DISAPLAY_ORDER";
        }
        if (warningMessage != "") {
            this.showMessageBox(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveDataToDb(isDeleting) {
        if (!isDeleting && this.validateRecord()) {
            return;
        }
        let params: SnProcReportTypeSaveUpdateDeleteRequestDTO = {
            "snProcRptRec": this.domain.record,
            "businessUnit": this.domain.record.businessUnit,
            "isCreating":   this.domain.newRecord,
            "isUpdating":   !isDeleting && !this.domain.newRecord,
            "isDeleting":   isDeleting,
        };

        this.snProcessReportTypeService.saveUpdateDelSnProcessRptType( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if ( isDeleting ) {
                        this.removeFromGrid();
                    } else {
                        let snProcessReportRecord = data.snProcRptRec;
                        this.updateSnProcessReportTypeGridData(snProcessReportRecord);
                        this.domain.saveCancel();
                        this.setRecord(snProcessReportRecord);
                    }
                }
            } );
    }

    updateSnProcessReportTypeGridData(snProcessReportRecord) {
        if (this.domain.newRecord) {
            this.domain.originalGridData.push(snProcessReportRecord);
            this.domain.currentGridResults.push(snProcessReportRecord);
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
        } else {
            if (this.domain.originalGridData && this.domain.originalGridData.length > 0) {
                let rowIndex = this.domain.originalGridData.findIndex(item => item.snRptType == snProcessReportRecord.snRptType);
                if (rowIndex != -1) {
                    this.domain.originalGridData[rowIndex] = snProcessReportRecord;
                }
            }
            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0) {
                let rowIndex = this.domain.currentGridResults.findIndex(item => item.snRptType == snProcessReportRecord.snRptType);
                if (rowIndex != -1) {
                    this.domain.currentGridResults[rowIndex] = snProcessReportRecord;
                }
            }
        }
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.saveDataToDb(true);
                }
            });
    }

    removeFromGrid() {
        let index = this.domain.originalGridData.findIndex((data) => data.snDevHistRptPk == this.domain.currentSelectedRecord.snDevHistRptPk);
        if (index != -1) {
            this.domain.originalGridData.splice(index, 1);
        }
        if (this.domain.currentGridResults.length > 0) {
            this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
            }
            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
            this.domain.saveCancel();
        }
        if (this.domain.originalGridData.length == 0) {
            this.domain.currentSelectedRecord = null;
            this.domain.saveCancel();
        }
        this.setRecord(this.domain.currentSelectedRecord);
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    allowPrev () {
        return this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext () {
        return this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1;
    }
}

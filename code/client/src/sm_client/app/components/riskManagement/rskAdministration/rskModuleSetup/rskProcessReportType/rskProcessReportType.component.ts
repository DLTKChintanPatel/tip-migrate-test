import { RouterModule } from '@angular/router';// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import {RskProcessReportTypeService} from './rskProcessReportType.service';
import {RskProcessReportTypeDomain} from './rskProcessReportType.domain';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../../../messageDialogBox/messageDialogBox.service";
// TODO: Fix hlog import - import $log from "hlog";
import {RskProcessReportTypeCommonController} from "./rskProcessReportTypeCommon.controller";
import {RskProcessReportDeleteRequestDTO} from "src/sm_client/app/common/dataservice/dto/rskProcessReportDeleteRequestDTO.model";
import {RskProcessReportUpdateSaveRequestDTO} from "src/sm_client/app/common/dataservice/dto/rskProcessReportUpdateSaveRequestDTO.model";
import {prepareCheckboxParams} from "../../../../../utils/dxUtils/dxCheckboxUtils";

@Component({
	selector: 'rsk-process-report-type',
    templateUrl: './rskProcessReportType.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
  })
export class RskProcessReportType extends RskProcessReportTypeCommonController implements OnInit, OnDestroy{
    rskProcessReportTypeService: RskProcessReportTypeService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: RskProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    booleanFields: string[]

    constructor(rskProcessReportTypeService: RskProcessReportTypeService, angularDataService: AngularDataService,
                rskProcessReportTypeDomain: RskProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("rskProcessReportType", angularDataService, rskProcessReportTypeDomain, messageDialogBoxService, navigationService, tipSharedService);

        this.domain = rskProcessReportTypeDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.rskProcessReportTypeService = rskProcessReportTypeService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.setAccess();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.booleanFields = ["showProcessing", "showApprovals", "showClosure", "showActionHist", "showAttention", "showReportTitle",
            "showIntroMtsn", "showCloseMtsn", "showAuthor", "showAuthTitle", "showBlankApproval", "showBlankClosure",
            "addPageHeader", "addPageFooter"];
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
        if (this.domain.record.dfltLinesHeader > 7
            || this.domain.record.dfltLinesBody > 7
            || this.domain.record.dfltLinesFooter > 7) {
            warningMessage = "BLANK_LINE_LIMIT_EXCEEDED";
        } else if (!this.domain.record.rskRptType) {
            warningMessage = "PLEASE_ENTER_A_REPORT_SETUP_TYPE_BEFORE_CONTINUING";
        } else if (!this.domain.record.rskRptTypeOrder) {
            warningMessage = "PLEASE_ENTER_A_REPORT_SETUP_ORDER_BEFORE_CONTINUING";
        }
        if (warningMessage != "") {
            this.showMessageBox(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    prepareAllCheckboxParams(checkboxNameList) {
        let checkBoxParams = {};
        checkboxNameList.forEach((item : string) => {
            checkBoxParams[item] = prepareCheckboxParams(this.domain.record, item);
        });
        return checkBoxParams;
    }

    saveData() {
        if (this.validateRecord()) {
            return;
        }
        let params: RskProcessReportUpdateSaveRequestDTO = {
            "rskProcessReportRecord": {
                ...this.domain.record,
                ...this.prepareAllCheckboxParams(this.booleanFields)
            },
            "businessUnit":           this.domain.record.businessUnit,
            "isNew":                  this.domain.newRecord
        };

        this.rskProcessReportTypeService.updateSaveRskProcessReportRecord( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let rskProcessReportRecord = data.rskProcessReportRecord;
                    this.updateRskProcessReportTypeGridData(rskProcessReportRecord);
                    this.domain.saveCancel();
                    this.setRecord(rskProcessReportRecord)
                }
            } );
    }

    updateRskProcessReportTypeGridData(rskProcessReportRecord) {
        if (this.domain.newRecord) {
            this.domain.originalGridData.push(rskProcessReportRecord);
            this.domain.currentGridResults.push(rskProcessReportRecord);
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
        } else {

            if (this.domain.originalGridData && this.domain.originalGridData.length > 0) {
                let rowIndex = this.domain.originalGridData.findIndex(item => item.rskRptType == rskProcessReportRecord.rskRptType);
                if (rowIndex != -1) {
                    this.domain.originalGridData[rowIndex] = rskProcessReportRecord;
                }
            }
            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0) {
                let rowIndex = this.domain.currentGridResults.findIndex(item => item.rskRptType == rskProcessReportRecord.rskRptType);
                if (rowIndex != -1) {
                    this.domain.currentGridResults[rowIndex] = rskProcessReportRecord;
                }
            }
        }
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_TYPE_WITH_RELATIONS_CONFIRM;
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSegment();
                }
            });
    }

    deleteSegment() {
        let params: RskProcessReportDeleteRequestDTO = {
            "rskRptType":   this.domain.currentSelectedRecord.rskRptType,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };

        this.rskProcessReportTypeService.deleteRskProcessReportRecord( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateComplaintCode: ', data );
                if ( data.message ) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    removeFromGrid() {
        let index = this.domain.originalGridData.findIndex((data) => data.rskProcessReportPk == this.domain.currentSelectedRecord.rskProcessReportPk);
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

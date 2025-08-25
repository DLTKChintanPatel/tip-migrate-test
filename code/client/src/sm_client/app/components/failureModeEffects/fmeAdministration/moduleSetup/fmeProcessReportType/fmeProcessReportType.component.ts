import { RouterModule } from '@angular/router';// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import {FmeProcessReportTypeService} from './fmeProcessReportType.service';
import {FmeProcessReportTypeDomain} from './fmeProcessReportType.domain';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../../../messageDialogBox/messageDialogBox.service";
// TODO: Fix hlog import - import $log from "hlog";
import {FmeProcessReportTypeCommonController} from "./fmeProcessReportTypeCommon.controller";
import {FmeProcessReportDeleteRequestDTO} from "src/sm_client/app/common/dataservice/dto/fmeProcessReportDeleteRequestDTO.model";
import {FmeProcessReportUpdateSaveRequestDTO} from "src/sm_client/app/common/dataservice/dto/fmeProcessReportUpdateSaveRequestDTO.model";
import {prepareCheckboxParams} from "../../../../../utils/dxUtils/dxCheckboxUtils";

@Component({
	selector: 'fme-process-report-type',
    templateUrl: './fmeProcessReportType.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,        FormsModule
    ],  })
export class FmeProcessReportType extends FmeProcessReportTypeCommonController implements OnInit, OnDestroy{
    fmeProcessReportTypeService: FmeProcessReportTypeService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: FmeProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    booleanFields: string[]

    constructor(fmeProcessReportTypeService: FmeProcessReportTypeService, angularDataService: AngularDataService,
                fmeProcessReportTypeDomain: FmeProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("fmeProcessReportType", angularDataService, fmeProcessReportTypeDomain, messageDialogBoxService, navigationService, tipSharedService);

        this.domain = fmeProcessReportTypeDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.fmeProcessReportTypeService = fmeProcessReportTypeService;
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
        } else if (!this.domain.record.fmeRptType) {
            warningMessage = "PLEASE_ENTER_A_REPORT_SETUP_TYPE_BEFORE_CONTINUING";
        } else if (!this.domain.record.fmeRptTypeOrder) {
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
        let params: FmeProcessReportUpdateSaveRequestDTO = {
            "fmeProcessReportRecord": {
                ...this.domain.record,
                ...this.prepareAllCheckboxParams(this.booleanFields)
            },
            "businessUnit":           this.domain.record.businessUnit,
            "isNew":                  this.domain.newRecord
        };

        this.fmeProcessReportTypeService.updateSaveFmeProcessReportRecord( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let fmeProcessReportRecord = data.fmeProcessReportRecord;
                    this.updateFmeProcessReportTypeGridData(fmeProcessReportRecord);
                    this.domain.saveCancel();
                    this.setRecord(fmeProcessReportRecord)
                }
            } );
    }

    updateFmeProcessReportTypeGridData(fmeProcessReportRecord) {
        if (this.domain.newRecord) {
            this.domain.originalGridData.push(fmeProcessReportRecord);
            this.domain.currentGridResults.push(fmeProcessReportRecord);
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
        } else {

            if (this.domain.originalGridData && this.domain.originalGridData.length > 0) {
                let rowIndex = this.domain.originalGridData.findIndex(item => item.fmeRptType == fmeProcessReportRecord.fmeRptType);
                if (rowIndex != -1) {
                    this.domain.originalGridData[rowIndex] = fmeProcessReportRecord;
                }
            }
            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0) {
                let rowIndex = this.domain.currentGridResults.findIndex(item => item.fmeRptType == fmeProcessReportRecord.fmeRptType);
                if (rowIndex != -1) {
                    this.domain.currentGridResults[rowIndex] = fmeProcessReportRecord;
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
        let params: FmeProcessReportDeleteRequestDTO = {
            "fmeRptType":   this.domain.currentSelectedRecord.fmeRptType,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };

        this.fmeProcessReportTypeService.deleteFmeProcessReportRecord( params )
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
        let index = this.domain.originalGridData.findIndex((data) => data.fmeProcessReportPk == this.domain.currentSelectedRecord.fmeProcessReportPk);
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

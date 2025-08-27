import { RouterModule } from '@angular/router';// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import {ApqProcessReportTypeService} from './apqProcessReportType.service';
import {ApqProcessReportTypeDomain} from './apqProcessReportType.domain';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../../../messageDialogBox/messageDialogBox.service";
import {MESSAGE_DIALOG_BOX} from "src/sm_client/app/components/common/enums-angular";
// TODO: Fix hlog import - import $log from "hlog";
import {ApqProcessReportTypeCommonController} from "./apqProcessReportTypeCommon.controller";
import {ApqProcessReportDeleteRequestDTO} from "src/sm_client/app/common/dataservice/dto/apqProcessReportDeleteRequestDTO.model";
import {ApqProcessReportUpdateSaveRequestDTO} from "src/sm_client/app/common/dataservice/dto/apqProcessReportUpdateSaveRequestDTO.model";
import {prepareCheckboxParams} from "../../../../../utils/dxUtils/dxCheckboxUtils";

@Component({
	selector: 'apq-process-report-type',
    templateUrl: './apqProcessReportType.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
  })
export class ApqProcessReportType extends ApqProcessReportTypeCommonController implements OnInit, OnDestroy{
    apqProcessReportTypeService: ApqProcessReportTypeService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ApqProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    constructor(apqProcessReportTypeService: ApqProcessReportTypeService, angularDataService: AngularDataService,
        apqProcessReportTypeDomain: ApqProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("apqProcessReportType", angularDataService, apqProcessReportTypeDomain, messageDialogBoxService, navigationService, tipSharedService);

        this.domain = apqProcessReportTypeDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.apqProcessReportTypeService = apqProcessReportTypeService;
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
        if (this.domain.record.dfltLinesHeader > 7
            || this.domain.record.dfltLinesBody > 7
            || this.domain.record.dfltLinesFooter > 7) {
            warningMessage = "BLANK_LINE_LIMIT_EXCEEDED";
        } else if (!this.domain.record.apqRptType) {
            warningMessage = "PLEASE_ENTER_A_REPORT_SETUP_TYPE_BEFORE_CONTINUING";
        } else if (!this.domain.record.apqRptTypeOrder) {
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

    getCheckboxNameList() {
        return ["showProcessing", "showApprovals", "showClosure", "showActionHist", "showAttention", "showReportTitle",
        "showIntroMtsn", "showCloseMtsn", "showAuthor", "showAuthTitle", "showBlankApproval", "showBlankClosure",
        "addPageHeader", "addPageFooter"];
    }

    saveData() {
        if (this.validateRecord()) {
            return;
        }
        let params: ApqProcessReportUpdateSaveRequestDTO = {
            "apqProcessReportRecord": {
                ...this.domain.record,
                ...this.prepareAllCheckboxParams(this.getCheckboxNameList())
            },
            "businessUnit":           this.domain.record.businessUnit,
            "isNew":                  this.domain.newRecord
        };

        this.apqProcessReportTypeService.updateSaveApqProcessReportRecord( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    let apqProcessReportRecord = data.apqProcessReportRecord;
                    this.updateApqProcessReportTypeGridData(apqProcessReportRecord);
                    this.domain.saveCancel();
                    this.setRecord(apqProcessReportRecord)
                }
            } );
    }

    updateApqProcessReportTypeGridData(apqProcessReportRecord) {
        if (this.domain.newRecord) {
            this.domain.originalGridData.push(apqProcessReportRecord);
            this.domain.currentGridResults.push(apqProcessReportRecord);
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
        } else {

            if (this.domain.originalGridData && this.domain.originalGridData.length > 0) {
                let rowIndex = this.domain.originalGridData.findIndex(item => item.apqRptType == apqProcessReportRecord.apqRptType);
                if (rowIndex != -1) {
                    this.domain.originalGridData[rowIndex] = apqProcessReportRecord;
                }
            }
            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0) {
                let rowIndex = this.domain.currentGridResults.findIndex(item => item.apqRptType == apqProcessReportRecord.apqRptType);
                if (rowIndex != -1) {
                    this.domain.currentGridResults[rowIndex] = apqProcessReportRecord;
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
        let params: ApqProcessReportDeleteRequestDTO = {
            "apqRptType":   this.domain.currentSelectedRecord.apqRptType,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };

        this.apqProcessReportTypeService.deleteApqProcessReportRecord( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateComplaintCode: ', data );
                if ( data.message ) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    removeFromGrid() {
        let index = this.domain.originalGridData.findIndex((data) => data.apqProcessReportPk == this.domain.currentSelectedRecord.apqProcessReportPk);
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

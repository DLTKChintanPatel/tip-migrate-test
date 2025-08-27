// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import {CaProcessReportTypeService} from './caProcessReportType.service';
import {CaProcessReportTypeDomain} from './caProcessReportType.domain';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../../../messageDialogBox/messageDialogBox.service";
// TODO: Fix hlog import - import $log from "hlog";
import {CaProcessReportTypeCommonController} from "./caProcessReportTypeCommon.controller";
import {CaProcessReportUpdateSaveRequestDTO} from "src/sm_client/app/common/dataservice/dto/caProcessReportUpdateSaveRequestDTO.model";
import {prepareCheckboxParams} from "../../../../../utils/dxUtils/dxCheckboxUtils";
import {CaProcessReportRequestDTO} from "src/sm_client/app/common/dataservice/dto/caProcessReportRequestDTO.model";

@Component({
	selector: 'ca-process-report-type',
    templateUrl: './caProcessReportType.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
  })
export class CaProcessReportType extends CaProcessReportTypeCommonController implements OnInit, OnDestroy{
    caProcessReportTypeService: CaProcessReportTypeService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CaProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    booleanFields: string[]

    constructor(caProcessReportTypeService: CaProcessReportTypeService, angularDataService: AngularDataService,
                caProcessReportTypeDomain: CaProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("caProcessReportType", angularDataService, caProcessReportTypeDomain, messageDialogBoxService, navigationService, tipSharedService);

        this.domain = caProcessReportTypeDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.caProcessReportTypeService = caProcessReportTypeService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.setAccess();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.booleanFields = ["showDiscrepancy", "showCauseCa", "showApprovals", "showFollowup", "showClosure", "showActionHist",
            "showPartCost", "showAttention", "showReportTitle", "showIntroMtsn", "showCloseMtsn", "showAuthor",
            "showAuthTile", "showBlankNew", "showBlankWca", "showBlankWa", "showBlankWfl", "showBlankWcl",
            "caEnableSupEmailDest", "addPageHeader", "addPageFooter"];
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
        } else if (!this.domain.record.caRptType) {
            warningMessage = "PLEASE_ENTER_A_REPORT_SETUP_TYPE_BEFORE_CONTINUING";
        } else if (!this.domain.record.caRptTypeOrder) {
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
        let params: CaProcessReportUpdateSaveRequestDTO = {
            "caProcessReportRecord": {
                ...this.domain.record,
                ...this.prepareAllCheckboxParams(this.booleanFields)
            },
            "businessUnit":           this.domain.record.businessUnit,
            "isNew":                  this.domain.newRecord
        };

        this.caProcessReportTypeService.updateSaveCaProcessReportRecord( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let caProcessReportRecord = data.caProcessReportRecord;
                    this.updateCaProcessReportTypeGridData(caProcessReportRecord);
                    this.domain.saveCancel();
                    this.setRecord(caProcessReportRecord)
                }
            } );
    }

    updateCaProcessReportTypeGridData(caProcessReportRecord) {
        if (this.domain.newRecord) {
            this.domain.originalGridData.push(caProcessReportRecord);
            this.domain.currentGridResults.push(caProcessReportRecord);
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
        } else {

            if (this.domain.originalGridData && this.domain.originalGridData.length > 0) {
                let rowIndex = this.domain.originalGridData.findIndex(item => item.caRptType == caProcessReportRecord.caRptType);
                if (rowIndex != -1) {
                    this.domain.originalGridData[rowIndex] = caProcessReportRecord;
                }
            }
            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0) {
                let rowIndex = this.domain.currentGridResults.findIndex(item => item.caRptType == caProcessReportRecord.caRptType);
                if (rowIndex != -1) {
                    this.domain.currentGridResults[rowIndex] = caProcessReportRecord;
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
        let params: CaProcessReportRequestDTO = {
            "caRptType":   this.domain.currentSelectedRecord.caRptType,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };

        this.caProcessReportTypeService.deleteCaProcessReportRecord( params )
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
        let index = this.domain.originalGridData.findIndex((data) => data.caProcessReportPk == this.domain.currentSelectedRecord.caProcessReportPk);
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

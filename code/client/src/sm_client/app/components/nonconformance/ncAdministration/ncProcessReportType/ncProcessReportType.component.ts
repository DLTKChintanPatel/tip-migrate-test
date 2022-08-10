// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import {NcProcessReportTypeService} from './ncProcessReportType.service';
import {NcProcessReportTypeDomain} from './ncProcessReportType.domain';
import DataService from "../../../../common/dataservice/dataService";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import $log from "hlog";
import {NcProcessReportTypeCommonController} from "./ncProcessReportTypeCommon.controller";
import {prepareCheckboxParams} from "../../../../utils/dxUtils/dxCheckboxUtils";
import {NcProcessReportTypeRequestDTO} from "../../../../common/dataservice/dto/ncProcessReportTypeRequestDTO.model";

@Component({
	selector: 'nc-process-report-type',
    templateUrl: './ncProcessReportType.html'
  })
export class NcProcessReportType extends NcProcessReportTypeCommonController implements OnInit, OnDestroy{
    ncProcessReportTypeService: NcProcessReportTypeService;
    dataService: DataService;
    vari: any[];
    domain: NcProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;

    booleanFields: string[]

    constructor(ncProcessReportTypeService: NcProcessReportTypeService, dataService: DataService,
                ncProcessReportTypeDomain: NcProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("ncProcessReportType", dataService, ncProcessReportTypeDomain, messageDialogBoxService, uiRouter, tipSharedService);

        this.domain = ncProcessReportTypeDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.ncProcessReportTypeService = ncProcessReportTypeService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;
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

    prepareAllCheckboxParams(checkboxNameList) {
        let checkBoxParams = {};
        checkboxNameList.forEach((item : string) => {
            checkBoxParams[item] = prepareCheckboxParams(this.domain.record, item);
        });
        return checkBoxParams;
    }

    saveData() {
        let params: NcProcessReportTypeRequestDTO = {
            "processRecord":      {
                ...this.domain.record,
                ...this.prepareAllCheckboxParams(this.booleanFields)
            },
            "isNew":              this.domain.newRecord,
            "delete":             false,
            "headerMemo":         this.domain.record.reportMemoText,
            "headerEdited":       this.domain.record.headerEdited,
            "introductionMemo":   this.domain.record.introductionMemoText,
            "introductionEdited": this.domain.record.introductionEdited,
            "closingMemo":        this.domain.record.closingMemoText,
            "closingEdited":      this.domain.record.closingEdited,
            "footerMemo":         this.domain.record.reportFooterMemoText,
            "footerEdited":       this.domain.record.footerEdited,
            "businessUnit":       this.userData.businessUnit,
        };

        this.ncProcessReportTypeService.updateSaveDeleteNcProcessReportRecord( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let ncProcessReportRecord = data.processRecord;
                    this.updateNcProcessReportTypeGridData(ncProcessReportRecord);
                    this.domain.saveCancel();
                    this.setRecord(ncProcessReportRecord)
                }
            } );
    }

    updateNcProcessReportTypeGridData(ncProcessReportRecord) {
        if (this.domain.newRecord) {
            this.domain.originalGridData.push(ncProcessReportRecord);
            this.domain.currentGridResults.push(ncProcessReportRecord);
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
        } else {

            if (this.domain.originalGridData && this.domain.originalGridData.length > 0) {
                let rowIndex = this.domain.originalGridData.findIndex(item => item.ncRptType == ncProcessReportRecord.ncRptType);
                if (rowIndex != -1) {
                    this.domain.originalGridData[rowIndex] = ncProcessReportRecord;
                }
            }
            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0) {
                let rowIndex = this.domain.currentGridResults.findIndex(item => item.ncRptType == ncProcessReportRecord.ncRptType);
                if (rowIndex != -1) {
                    this.domain.currentGridResults[rowIndex] = ncProcessReportRecord;
                }
            }
        }
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSegment();
                }
            });
    }

    deleteSegment() {
        let params: NcProcessReportTypeRequestDTO = {
            "isNew":              false,
            "delete":             true,
            "processRecord":      this.domain.record,
            "headerMemo":         "",
            "headerEdited":       false,
            "introductionMemo":   "",
            "introductionEdited": false,
            "closingMemo":        "",
            "closingEdited":      false,
            "footerMemo":         "",
            "footerEdited":       false,
            "businessUnit":       this.userData.businessUnit,
        };

        this.ncProcessReportTypeService.updateSaveDeleteNcProcessReportRecord( params )
            .subscribe( data => {
                $log.info( 'saveUpdateComplaintCode: ', data );
                if ( data.message ) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    removeFromGrid() {
        let index = this.domain.originalGridData.findIndex((data) => data.ncProcessReportPk == this.domain.currentSelectedRecord.ncProcessReportPk);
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

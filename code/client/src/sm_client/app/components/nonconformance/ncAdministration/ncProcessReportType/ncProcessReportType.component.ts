// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {NcProcessReportTypeService} from './ncProcessReportType.service';
import {NcProcessReportTypeDomain} from './ncProcessReportType.domain';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
// TODO: Fix hlog import - import $log from "hlog";
import {NcProcessReportTypeCommonController} from "./ncProcessReportTypeCommon.controller";
import {NcProcessReportTypeRequestDTO} from "src/sm_client/app/common/dataservice/dto/ncProcessReportTypeRequestDTO.model";

@Component({
	selector: 'nc-process-report-type',
    templateUrl: './ncProcessReportType.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
  })
export class NcProcessReportType extends NcProcessReportTypeCommonController implements OnInit, OnDestroy{
    ncProcessReportTypeService: NcProcessReportTypeService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: NcProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    constructor(ncProcessReportTypeService: NcProcessReportTypeService, angularDataService: AngularDataService,
                ncProcessReportTypeDomain: NcProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("ncProcessReportType", angularDataService, ncProcessReportTypeDomain, messageDialogBoxService, navigationService, tipSharedService);

        this.domain = ncProcessReportTypeDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.ncProcessReportTypeService = ncProcessReportTypeService;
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

    saveData() {
        let params: NcProcessReportTypeRequestDTO = {
            "processRecord":      this.domain.record,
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
                // TODO: Fix hlog usage - $log.info( 'saveUpdateComplaintCode: ', data );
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

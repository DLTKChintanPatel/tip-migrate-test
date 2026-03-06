import { Router, RouterModule } from '@angular/router';
import { Component, OnDestroy, OnInit, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from '../../../../../services/navigation.service';
import {RskProcessReportTypeService} from './rskProcessReportType.service';
import {RskProcessReportTypeDomain} from './rskProcessReportType.domain';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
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
    changeDetection: ChangeDetectionStrategy.OnPush
  })
export class RskProcessReportType extends RskProcessReportTypeCommonController implements OnInit, OnDestroy{
    booleanFields: string[]

    readonly allowPrev = computed(() => {
        const currentGridResults = this.domain.currentGridResults();
        const saveDataDisable = this.domain.saveDataDisable();
        const currentRecordIndex = this.domain.currentRecordIndex();
        return currentGridResults && saveDataDisable && currentRecordIndex > 0;
    });

    readonly allowNext = computed(() => {
        const currentGridResults = this.domain.currentGridResults();
        const saveDataDisable = this.domain.saveDataDisable();
        const currentRecordIndex = this.domain.currentRecordIndex();
        return currentGridResults && saveDataDisable && currentRecordIndex < currentGridResults.length - 1;
    });

    constructor(
        readonly rskProcessReportTypeService: RskProcessReportTypeService,
        angularDataService: AngularDataService,
        readonly domain: RskProcessReportTypeDomain,
        navigationService: NavigationService,
        tipSharedService: TipSharedService,
        router: Router
    ) {
        super("rskProcessReportType", angularDataService, domain, navigationService, tipSharedService, router);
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
        this.setRecord(this.domain.getCurrentSelectedRecord());
    }

    createNewSegment() {
        this.navToGeneralTab();
        this.domain.createRecord();
        this.domain.setRecord(this.domain.getNewRecord(this.userData));
    }

    validateRecord() {
        const record = this.domain.getRecord();
        let warningMessage = "";
        if (record.dfltLinesHeader > 7
            || record.dfltLinesBody > 7
            || record.dfltLinesFooter > 7) {
            warningMessage = "BLANK_LINE_LIMIT_EXCEEDED";
        } else if (!record.rskRptType) {
            warningMessage = "PLEASE_ENTER_A_REPORT_SETUP_TYPE_BEFORE_CONTINUING";
        } else if (!record.rskRptTypeOrder) {
            warningMessage = "PLEASE_ENTER_A_REPORT_SETUP_ORDER_BEFORE_CONTINUING";
        }
        if (warningMessage != "") {
            this.showMessageBox(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    prepareAllCheckboxParams(checkboxNameList) {
        const record = this.domain.getRecord();
        let checkBoxParams = {};
        checkboxNameList.forEach((item : string) => {
            checkBoxParams[item] = prepareCheckboxParams(record, item);
        });
        return checkBoxParams;
    }

    saveData() {
        if (this.validateRecord()) {
            return;
        }
        const record = this.domain.getRecord();
        let params: RskProcessReportUpdateSaveRequestDTO = {
            "rskProcessReportRecord": {
                ...record,
                ...this.prepareAllCheckboxParams(this.booleanFields)
            },
            "businessUnit":           record.businessUnit,
            "isNew":                  this.domain.isNewRecord()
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
        if (this.domain.isNewRecord()) {
            const originalGridData = this.domain.getOriginalGridData();
            const currentGridResults = this.domain.getCurrentGridResults();
            this.domain.setOriginalGridData([...originalGridData, rskProcessReportRecord]);
            this.domain.setCurrentGridResults([...currentGridResults, rskProcessReportRecord]);
            this.domain.setCurrentRecordIndex(currentGridResults.length);
        } else {
            const originalGridData = this.domain.getOriginalGridData();
            const currentGridResults = this.domain.getCurrentGridResults();

            if (originalGridData && originalGridData.length > 0) {
                let rowIndex = originalGridData.findIndex(item => item.rskRptType == rskProcessReportRecord.rskRptType);
                if (rowIndex != -1) {
                    const updatedOriginal = [...originalGridData];
                    updatedOriginal[rowIndex] = rskProcessReportRecord;
                    this.domain.setOriginalGridData(updatedOriginal);
                }
            }
            if (currentGridResults && currentGridResults.length > 0) {
                let rowIndex = currentGridResults.findIndex(item => item.rskRptType == rskProcessReportRecord.rskRptType);
                if (rowIndex != -1) {
                    const updatedCurrent = [...currentGridResults];
                    updatedCurrent[rowIndex] = rskProcessReportRecord;
                    this.domain.setCurrentGridResults(updatedCurrent);
                }
            }
        }
    }

    triggerDelete() {
        this.showMessageBox("DELETE_TYPE_WITH_RELATIONS_CONFIRM", this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSegment();
                }
            });
    }

    deleteSegment() {
        const currentSelectedRecord = this.domain.getCurrentSelectedRecord();
        let params: RskProcessReportDeleteRequestDTO = {
            "rskRptType":   currentSelectedRecord.rskRptType,
            "businessUnit": currentSelectedRecord.businessUnit
        };

        this.rskProcessReportTypeService.deleteRskProcessReportRecord( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    removeFromGrid() {
        const currentSelectedRecord = this.domain.getCurrentSelectedRecord();
        const originalGridData = this.domain.getOriginalGridData();
        const currentGridResults = this.domain.getCurrentGridResults();
        let currentRecordIndex = this.domain.getCurrentRecordIndex();

        let index = originalGridData.findIndex((data) => data.rskProcessReportPk == currentSelectedRecord.rskProcessReportPk);
        if (index != -1) {
            const updatedOriginal = [...originalGridData];
            updatedOriginal.splice(index, 1);
            this.domain.setOriginalGridData(updatedOriginal);
        }
        if (currentGridResults.length > 0) {
            const updatedCurrent = [...currentGridResults];
            updatedCurrent.splice(currentRecordIndex, 1);
            this.domain.setCurrentGridResults(updatedCurrent);

            if (currentRecordIndex > 0) {
                currentRecordIndex--;
            }
            this.domain.setCurrentRecordIndex(currentRecordIndex);
            this.domain.setCurrentSelectedRecord(updatedCurrent[currentRecordIndex]);
            this.domain.saveCancel();
        }
        if (originalGridData.length == 0) {
            this.domain.setCurrentSelectedRecord(null);
            this.domain.saveCancel();
        }
        this.setRecord(this.domain.getCurrentSelectedRecord());
    }

    prevRecord() {
        const currentRecordIndex = this.domain.getCurrentRecordIndex();
        const currentGridResults = this.domain.getCurrentGridResults();
        this.domain.setCurrentRecordIndex(currentRecordIndex - 1);
        this.setRecord(currentGridResults[currentRecordIndex - 1]);
    }

    nextRecord() {
        const currentRecordIndex = this.domain.getCurrentRecordIndex();
        const currentGridResults = this.domain.getCurrentGridResults();
        this.domain.setCurrentRecordIndex(currentRecordIndex + 1);
        this.setRecord(currentGridResults[currentRecordIndex + 1]);
    }

    firstRecord() {
        const currentGridResults = this.domain.getCurrentGridResults();
        this.domain.setCurrentRecordIndex(0);
        this.setRecord(currentGridResults[0]);
    }

    lastRecord() {
        const currentGridResults = this.domain.getCurrentGridResults();
        this.domain.setCurrentRecordIndex(currentGridResults.length - 1);
        this.setRecord(currentGridResults[currentGridResults.length - 1]);
    }
}

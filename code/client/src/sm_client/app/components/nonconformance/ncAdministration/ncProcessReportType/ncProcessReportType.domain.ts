'use strict';

import { Injectable } from '@angular/core';
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {EventQueueService} from "../../../../appEvent/event.queue.service";
import {NcProcessReport} from "src/sm_client/app/common/dataservice/domain/ncProcessReport.model";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type NcProcessReportTypeDomainEventTypes =
    'RECORD_CHANGED' ;

@Injectable({
  providedIn: 'root',
})
export class NcProcessReportTypeDomain extends EventQueueService<NcProcessReportTypeDomainEventTypes, any> implements DomainInterface {
    currentRecordIndex: number,
    currentGridResults: (NcProcessReport) [],
    recordEdited: boolean,
    currentSelectedRecord: NcProcessReport,
    originalGridData: (NcProcessReport) [],
    newRecord: boolean,
    saveDataDisable: boolean,
    businessUnit: string,
    dataGrid: GridComponent,
    gridSettings: any,
    viewOnly: boolean,
    record: any,
    isFieldReadOnly: boolean;

    constructor () {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return  (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    createRecord() {
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited() {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    clear () {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
        this.record = null;
        this.viewOnly = false;
        this.isFieldReadOnly = false;
    }

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecord;
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: NcProcessReport[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: NcProcessReport[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: NcProcessReport) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
    }

    getNewRecord(userData: any) {
        return {
            "businessUnit":           userData.businessUnit,
            "addPageHeader":          "F",
            "addPageFooter":          "F",
            "allowReportNew":         "T",
            "allowReportSpr":         "T",
            "allowReportWpd":         "T",
            "allowReportWca":         "T",
            "allowReportWd":          "T",
            "allowReportWa":          "T",
            "allowReportWcl":         "T",
            "allowReportCls":         "T",
            "allowReportVd":          "T",
            "defaultPopupCheckbox":   "F",
            "excludeProcessingDates": "F",
            "groupReportBy":          "S",
            "ncRptIntExt":            "I",
            "ncEnableSupEmailDest":   "F",
            "printTaskPlanEnd":       "F",
            "reportIdType":           "F",
            "showActionHist":         "F",
            "showApprovals":          "F",
            "showAttention":          "F",
            "showAuthor":             "F",
            "showAuthTile":           "F",
            "showBlankWcl":           "F",
            "showBlankWa":            "F",
            "showBlankWd":            "F",
            "showBlankWca":           "F",
            "showCloseMtsn":          "F",
            "showCauseCa":            "F",
            "showClosure":            "F",
            "showCreatePre":          "F",
            "showDisposition":        "F",
            "showIdentification":     "F",
            "showIntroMtsn":          "F",
            "showInvestigationText":  "F",
            "showPartCost":           "F",
            "showReportTitle":        "F",
            "suppressSubassy":        "F",
            "pageHeaderMtsn":         0,
            "pageFooterMtsn":         0,
            "introMtsn":              0,
            "closeMtsn":              0,
            "dfltCustomerReportable": "F"
        };
    }

    setDataGrid(dataGrid: GridComponent) {
        this.dataGrid = dataGrid;
    }

    getDataGrid() {
        return this.dataGrid;
    }

    setViewOnly(viewOnly: boolean) {
        this.viewOnly = viewOnly;
    }

    isViewOnly() {
        return this.viewOnly;
    }

    setRecordEdited(recordEdited: boolean) {
        this.recordEdited = recordEdited;
    }

    isRecordEdited() {
        return this.recordEdited;
    }

    setNewRecord(newRecord: boolean) {
        this.newRecord = newRecord;
    }

    isNewRecord() {
        return this.newRecord;
    }
}

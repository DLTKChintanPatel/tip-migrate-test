'use strict';

import { Injectable } from '@angular/core';
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {EventQueueService} from "../../../../../appEvent/event.queue.service";
import {CmProcessReport} from "src/sm_client/app/common/dataservice/domain/cmProcessReport.model";
import { DomainInterface } from "../../../../../interfaces/domain.interface";

export type CmProcessReportTypeDomainEventTypes =
    'RECORD_CHANGED' ;

@Injectable({
  providedIn: 'root',
})
export class CmProcessReportTypeDomain extends EventQueueService<CmProcessReportTypeDomainEventTypes, any> implements DomainInterface {
    currentRecordIndex: number;
    currentGridResults: (CmProcessReport) [];
    recordEdited: boolean;
    currentSelectedRecord: CmProcessReport;
    originalGridData: (CmProcessReport) [];
    newRecord: boolean;
    saveDataDisable: boolean;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    viewOnly: boolean;
    record: any;
    isFieldReadOnly: boolean;
    isScreenReadOnly: boolean;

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
        this.isScreenReadOnly = false;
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

    setOriginalGridData(originalGridData: CmProcessReport[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: CmProcessReport[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: CmProcessReport) {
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
            "cmRptType":              null,
            "cmRptTypeOrder":         null,
            "showProcessing":         false,
            "showApprovals":          false,
            "showClosure":            false,
            "showActionHist":         false,
            "dfltLinesHeader":        null,
            "dfltLinesBody":          null,
            "dfltLinesFooter":        null,
            "attention":              null,
            "showAttention":          false,
            "reportTitle":            null,
            "showReportTitle":        false,
            "introMtsn":              0,
            "showIntroMtsn":          false,
            "closeMtsn":              0,
            "showCloseMtsn":          false,
            "author":                 null,
            "showAuthor":             false,
            "authTitle":              null,
            "showAuthTitle":          false,
            "businessUnit":           userData.businessUnit,
            "showBlankApproval":      false,
            "showBlankClosure":       false,
            "pageHeaderMtsn":         0,
            "pageFooterMtsn":         0,
            "addPageHeader":          false,
            "addPageFooter":          false,
            "introText":              null,
            "introTextUpdated":       false,
            "closeText":              null,
            "closeTextUpdated":       false,
            "pageHeaderText":         null,
            "pageHeaderTextUpdated":  false,
            "pageFooterText":         null,
            "pageFooterTextUpdated":  false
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

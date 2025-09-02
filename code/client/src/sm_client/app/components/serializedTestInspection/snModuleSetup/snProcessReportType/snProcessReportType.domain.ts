'use strict';

import { Injectable } from '@angular/core';
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {EventQueueService} from "../../../../appEvent/event.queue.service";
import {SnDevHistRpt} from "src/sm_client/app/common/dataservice/domain/snDevHistRpt.model";
import { DomainInterface } from "../../../../interfaces/domain.interface";

export type SnProcessReportTypeDomainEventTypes =
    'RECORD_CHANGED' ;

@Injectable({
  providedIn: 'root',
})
export class SnProcessReportTypeDomain extends EventQueueService<SnProcessReportTypeDomainEventTypes, any> implements DomainInterface {
    currentRecordIndex: number,
    currentGridResults: (SnDevHistRpt) [],
    recordEdited: boolean,
    currentSelectedRecord: SnDevHistRpt,
    originalGridData: (SnDevHistRpt) [],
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

    setOriginalGridData(originalGridData: SnDevHistRpt[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: SnDevHistRpt[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: SnDevHistRpt) {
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
            "snDevHistRptPk":       0,
            "snRptType":            "",
            "snRptTypeOrder":       "",
            "isTextRevised":        "F",
            "listNc":               "F",
            "listLinkedCa":         "F",
            "listRiSummary":        "F",
            "listIpSummary":        "F",
            "listTiSummary":        "F",
            "useDevHistOnly":       "F",
            "showDevHistApproval":  "F",
            "addPageFooter":        "F",
            "pageFooterMtsn":       0,
            "businessUnit":         userData.businessUnit,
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

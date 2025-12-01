'use strict';

import { Injectable } from '@angular/core';
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {EventQueueService} from "../../../../../appEvent/event.queue.service";
import {ChProcessReportFullDTO} from "src/sm_client/app/common/dataservice/dto/chProcessReportFullDTO.model";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type ChProcessReportTypeDomainEventTypes =
    'RECORD_CHANGED' ;

@Injectable({
  providedIn: 'root',
})
export class ChProcessReportTypeDomain extends EventQueueService<ChProcessReportTypeDomainEventTypes, any> implements DomainInterface {
    currentRecordIndex: number;
    currentGridResults: (ChProcessReportFullDTO) [];
    recordEdited: boolean;
    currentSelectedRecord: ChProcessReportFullDTO;
    originalGridData: (ChProcessReportFullDTO) [];
    newRecord: boolean;
    saveDataDisable: boolean;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    viewOnly: boolean;
    record: any;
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

    setOriginalGridData(originalGridData: ChProcessReportFullDTO[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: ChProcessReportFullDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: ChProcessReportFullDTO) {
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
            "chRptType":                null,
            "businessUnit":             userData.businessUnit,
            "chRptTypeOrder":           null,
            "dfltLinesHeader":          null,
            "dfltLinesBody":            null,
            "dfltLinesFooter":          null,
            "chRptIntExt":              "I",
            "attention":                null,
            "showAttention":            false,
            "reportTitle":              null,
            "showReportTitle":          false,
            "introductionMtsn":         0,
            "showIntroduction":         false,
            "closingMtsn":              0,
            "showClosing":              false,
            "author":                   null,
            "showAuthor":               false,
            "authorTitle":              null,
            "showAuthorTitle":          false,
            "showIdentification":       false,
            "showProduct":              false,
            "showComplaint":            false,
            "showEvaluation":            false,
            "showApprovals":            false,
            "showCauseCa":              false,
            "showClosure":              false,
            "showActionHist":           false,
            "showBlankProduct":         false,
            "showBlankComplaint":       false,
            "showBlankEvaluation":      false,
            "showBlankApproval":        false,
            "showBlankCauseCa":         false,
            "showBlankClosure":         false,
            "pageHeaderMtsn":           0,
            "pageFooterMtsn":           0,
            "addPageHeader":            false,
            "addPageFooter":            false,
            "introductionText":         null,
            "introductionTextUpdated":  false,
            "closingText":              null,
            "closingTextUpdated":       false,
            "pageHeaderText":           null,
            "pageHeaderTextUpdated":    false,
            "pageFooterText":           null,
            "pageFooterTextUpdated":    false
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

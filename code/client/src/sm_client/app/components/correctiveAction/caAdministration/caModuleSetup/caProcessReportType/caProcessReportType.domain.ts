'use strict';

import { Injectable } from '@angular/core';
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {EventQueueService} from "../../../../../appEvent/event.queue.service";
import {CaProcessReportFullDTO} from "src/sm_client/app/common/dataservice/dto/CaProcessReportFullDTO.model";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type CaProcessReportTypeDomainEventTypes =
    'RECORD_CHANGED' ;

@Injectable({
  providedIn: 'root',
})
export class CaProcessReportTypeDomain extends EventQueueService<CaProcessReportTypeDomainEventTypes, any> implements DomainInterface {
    currentRecordIndex: number;
    currentGridResults: (CaProcessReportFullDTO) [];
    recordEdited: boolean;
    currentSelectedRecord: CaProcessReportFullDTO;
    originalGridData: (CaProcessReportFullDTO) [];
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

    setOriginalGridData(originalGridData: CaProcessReportFullDTO[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: CaProcessReportFullDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: CaProcessReportFullDTO) {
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
            "caRptType":                null,
            "caRptTypeOrder":           null,
            "businessUnit":             userData.businessUnit,
            "caRptIntExt":              "I",
            "dfltLinesHeader":          null,
            "dfltLinesBody":            null,
            "dfltLinesFooter":          null,
            "caEnableSupEmailDest":     false,
            "caHeaderMessage":          null,
            "caHeaderSubject":          null,
            "caHeaderFrom":             null,
            "massEmailSelection":       "R",
            "addPageHeader":            false,
            "pageHeaderText":           null,
            "showReportTitle":          false,
            "reportTitle":              null,
            "showAttention":            false,
            "attention":                null,
            "showIntroMtsn":            false,
            "introMtsn":                0,
            "showDiscrepancy":          false,
            "showApprovals":            false,
            "showBlankWa":              false,
            "showClosure":              false,
            "showBlankWcl":             false,
            "showCauseCa":              false,
            "showBlankWca":             false,
            "showFollowup":             false,
            "showActionHist":           false,
            "showPartCost":             false,
            "showAuthor":               false,
            "author":                   null,
            "showAuthTile":            false,
            "authTitle":                null,
            "showCloseMtsn":            false,
            "closeText":                null,
            "addPageFooter":            false,
            "pageFooterText":           null,
            "reportStyle":              "N",
            "closeMtsn":                0,
            "showBlankNew":             false,
            "showBlankWfl":             false,
            "caHeaderCc":               null,
            "caFooterMessage":          null,
            "caHeaderReplyTo":          null,
            "pageHeaderMtsn":           0,
            "pageFooterMtsn":           0,
            "introText":                null,
            "introTextUpdated":         false,
            "closeTextUpdated":         false,
            "pageHeaderTextUpdated":    false,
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

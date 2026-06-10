import { Injectable, signal } from '@angular/core';
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {EventQueueService} from "../../../../../appEvent/event.queue.service";
import {RskProcessReport} from "src/sm_client/app/common/dataservice/domain/rskProcessReport.model";
import { DomainInterface } from "../../../../../interfaces/domain.interface";
import { UserData } from 'src/sm_client/app/common/user/user';

export type RskProcessReportTypeDomainEventTypes =
    'RECORD_CHANGED' ;

@Injectable({
  providedIn: 'root',
})
export class RskProcessReportTypeDomain extends EventQueueService<RskProcessReportTypeDomainEventTypes, any> implements DomainInterface {
    // Signals
    readonly recordEdited = signal<boolean>(false);
    readonly currentSelectedRecord = signal<RskProcessReport>(null);
    readonly originalGridData = signal<RskProcessReport[]>([]);
    readonly newRecord = signal<boolean>(false);
    readonly saveDataDisable = signal<boolean>(true);
    readonly viewOnly = signal<boolean>(false);
    readonly record = signal<any>(null);
    readonly currentRecordIndex = signal<number>(-1);
    readonly currentGridResults = signal<RskProcessReport[]>([]);

    // Non-signal properties
    dataGrid: GridComponent = null;
    businessUnit: string;
    gridSettings: any;

    constructor () {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: UserData) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: UserData): boolean {
        return  (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    createRecord() {
        this.setRecordEdited(true);
        this.setNewRecord(true);
        this.setSaveDataDisable(false);
    }

    recordIsEdited() {
        this.setRecordEdited(true);
        this.setSaveDataDisable(false);
    }

    saveCancel() {
        this.setRecordEdited(false);
        this.setNewRecord(false);
        this.setSaveDataDisable(true);
    }

    clear () {
        this.setRecordEdited(false);
        this.setNewRecord(false);
        this.setSaveDataDisable(true);
        this.setOriginalGridData([]);
        this.setCurrentGridResults([]);
        this.setCurrentRecordIndex(-1);
        this.setCurrentSelectedRecord(null);
        this.setRecord(null);
        this.setViewOnly(false);
    }

    getOriginalGridData() {
        return this.originalGridData();
    }

    getCurrentGridResults() {
        return this.currentGridResults();
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecord();
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex();
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: RskProcessReport[]) {
        this.originalGridData.set(originalGridData);
    }

    setCurrentGridResults(currentGridResults: RskProcessReport[]) {
        this.currentGridResults.set(currentGridResults);
    }

    setCurrentSelectedRecord(currentSelectedRecord: RskProcessReport) {
        this.currentSelectedRecord.set(currentSelectedRecord);
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex.set(currentRecordIndex);
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    clearFlags() {
        this.setRecordEdited(false);
        this.setNewRecord(false);
    }

    setRecord(record: any) {
        this.record.set(record);
    }

    getRecord() {
        return this.record();
    }

    setSaveDataDisable(saveDataDisable: boolean) {
        this.saveDataDisable.set(saveDataDisable);
    }

    getSaveDataDisable() {
        return this.saveDataDisable();
    }

    getNewRecord(userData: any) {
        return {
            "rskRptType":              null,
            "rskRptTypeOrder":         null,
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
        this.viewOnly.set(viewOnly);
    }

    isViewOnly() {
        return this.viewOnly();
    }

    setRecordEdited(recordEdited: boolean) {
        this.recordEdited.set(recordEdited);
    }

    isRecordEdited() {
        return this.recordEdited();
    }

    setNewRecord(newRecord: boolean) {
        this.newRecord.set(newRecord);
    }

    isNewRecord() {
        return this.newRecord();
    }
}

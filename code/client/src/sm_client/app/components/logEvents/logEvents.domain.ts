// LINT_TAG E2BB62C01B0E377DB4B37E481EBA3ED774789CFF07DFB6FF9F1207441413D53B
'use strict';

import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { TempEmptyModel } from "../../common/dataservice/domain/tempEmptyModel.model";
import { CodeMaintenanceDomainInterface } from "../../interfaces/codeMaintenanceDomain.interface";
import { DomainEventTypes, TabInfo } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { GenericCodeMaintenanceUtils } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import { GridComponent } from "../tipBasicComponents/grid/grid.component";

export type LogEventsDomainEventTypes = DomainEventTypes;

@Injectable({
    providedIn: 'root',
})

export class LogEventsDomain extends EventQueueService<LogEventsDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<TempEmptyModel, LogEventsDomainEventTypes> {

    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];

    currentRecordIndex: number;
    currentGridResults: (TempEmptyModel) [];
    recordEdited: boolean;
    currentSelectedRecord: TempEmptyModel;
    originalGridData: (TempEmptyModel) [];
    newRecord: boolean;
    queryData: queryDataType; 
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    viewOnly: boolean;

    constructor(){
        super();
        this.buIndependent = true;
        this.menuAccessKey = 'SNfrmSnLogEvents5';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.logevents", "LOG_EVENTS");
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.queryData = {
            active: true,
            usingChildren: false
        };
        //this.dispatchEvent("CLEAR_BUTTON_CLICKED");
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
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

    setOriginalGridData(originalGridData: TempEmptyModel[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: TempEmptyModel[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: TempEmptyModel) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    isBuIndependent() {
        return this.buIndependent;
    }

    getMenuAccessKey() {
        return this.menuAccessKey;
    }

    getTabInfoList() {
        return this.tabInfoList;
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
    }

    getNewRecord(userData: any) {
        return {
            "whoModified": userData.loginId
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

    clearQueryData(){
        this.queryData = {
            active: true,
            usingChildren : false
        };

        //this.dispatchEvent("CLEAR_BUTTON_CLICKED");
    }

    /*
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.queryData = {};
        this.active = true;
        this.activeQuery = true;
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = null;
        this.originalLogEventGridData = [];
        this.currentLogEventGridResults = [];
        this.currentLogEventIndex = 0;
        this.currentSelectedLogEvent = null;
        this.recordMapSource = null;
        this.logEventMapSource = null;

        this.allAttachmentBarSettings = [];
        this.findFormLoaded = {};
    }

    createRecord() {
        this.recordCreationInProcess = true;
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
        AP.set( this, {} );
        this.mapSource = [];
        this.queryData = {};
        this.active = true;
        this.activeQuery = true;
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = null;
    }

    dumpToLog () {
        $log.info( 'logEventsDomain ', AP.get( this ) );
    }

    setUiConfig ( type ) {
        this.uiConfig = type;
    }

    getUiConfig () {
        return this.uiConfig;
    }

    static factory () {
        return new LogEventsDomain();
    }
    */

}

type queryDataType = {
    active: boolean;
    usingChildren: boolean;
    [key: string]: any;
}


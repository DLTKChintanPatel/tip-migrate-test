// LINT_TAG E2BB62C01B0E377DB4B37E481EBA3ED774789CFF07DFB6FF9F1207441413D53B
'use strict';

import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { TempEmptyModel } from "../../common/dataservice/domain/tempEmptyModel.model";
import { CodeMaintenanceDomainInterface } from "../../interfaces/codeMaintenanceDomain.interface";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { DomainEventTypes, TabInfo } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { GenericCodeMaintenanceUtils } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import { TipInfoDrilldownComponent } from "../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { GridComponent } from "../tipBasicComponents/grid/grid.component";
import { TipAttachmentBarComponent } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";

export type LogEventsDomainEventTypes = DomainEventTypes
    | "SAVE_CONFIGURATION"
    | "OPEN_VIEW_LOG_EVENT"
    | "UPDATE_INTERVAL_CONTROL_GRID"
    | "OPEN_NEW_LOG_EVENT";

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
    queryData: {active: boolean; partNumber:number; serialNumber:number; workOrder:any; eventType:any;
        segment:any;
        segmentResult:any;
    };
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    viewOnly: boolean;

    active: boolean = true;
    mapSource = [];
    activeQuery = true;
    saveDataDisable = true;
    recordCreationInProcess = false;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();

    accessType: string;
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

    */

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

    clear (): void {

        /* todo: clear query data

        */
        //this.dispatchEvent("CLEAR_BUTTON_CLICKED");

        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;

        this.mapSource = [];
        this.active = true;
        this.activeQuery = true;
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = null;
        this.allAttachmentBarComponents = [];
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
        // todo: clear qeury data in this method

        //this.dispatchEvent("CLEAR_BUTTON_CLICKED");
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



    /*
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




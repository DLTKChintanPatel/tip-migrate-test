// LINT_TAG E2BB62C01B0E377DB4B37E481EBA3ED774789CFF07DFB6FF9F1207441413D53B
'use strict';

import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { TempEmptyModel } from "src/sm_client/app/common/dataservice/domain/tempEmptyModel.model";
import { CodeMaintenanceDomainInterface } from "../../interfaces/codeMaintenanceDomain.interface";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { DomainEventTypes, TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { GenericCodeMaintenanceUtils } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {
    TipAttachmentBarComponent,
    TipAttachmentSettings
} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import {SnLogEventDTO} from "src/sm_client/app/common/dataservice/dto/snLogEventDTO.model";
import {SnLogEventSummaryDTO} from "src/sm_client/app/common/dataservice/domain/snLogEventSummaryDTO.model";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type LogEventsDomainEventTypes = DomainEventTypes
    | "SAVE_CONFIGURATION"
    | "UPDATE_INTERVAL_CONTROL_GRID"
    | "OPEN_VIEW_EVENT"
    | "UPDATE_HEADER"
    | "REQUEST_RELOAD_EVENT_HISTORY"
    | "UI_CONFIG_EDITED";

@Injectable({
    providedIn: 'root',
})

export class LogEventsDomain extends EventQueueService<LogEventsDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<TempEmptyModel, LogEventsDomainEventTypes> {

    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];

    currentRecordIndex: number;
    currentGridResults: (SnLogEventSummaryDTO) [];
    recordEdited: boolean;
    currentSelectedRecord: SnLogEventSummaryDTO;
    originalGridData: (SnLogEventSummaryDTO) [];
    newRecord: boolean;
    queryData: {active: boolean; partNumber:string; serialNumber:string; workOrder:string; eventType:string;
        segment:string;
        segmentResult:string;
    };
    userData: {active: boolean; partNumber:string; serialNumber:string; workOrder:string; eventType:string;
        segment:string;
        segmentResult:string;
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

    originalLogEventGridData: SnLogEventDTO[];
    currentLogEventGridResults: SnLogEventDTO[];
    currentSelectedLogEvent: SnLogEventDTO;
    currentLogEventIndex: number;
    allAttachmentBarSettings: TipAttachmentSettings[];

    accessType: string;
    uiConfig: any;
    constructor(){
        super();
        this.buIndependent = true;
        this.menuAccessKey = 'SNfrmSnLogEvents5';
        this.tabInfoList = this.getCustomTabInfoList();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    getCustomTabInfoList() {
        return [
            {
                "name": "query",
                "url": "app.logevents.logeventsquery",
                "title": "QUERY"
            },
            {
                "name": "list",
                "url": "app.logevents.logeventslist",
                "title": "LIST"
            },
            {
                "name": "logEvents",
                "url": "app.logevents.logeventslogevent",
                "title": "LOG_EVENTS"
            }]
    }

    clear (): void {
        this.queryData = {
            active: true,
            partNumber:"",
            serialNumber:"",
            workOrder:"",
            eventType:"",
            segment:"",
            segmentResult:"",
        };
        this.userData = {
            active: true,
            partNumber:"",
            serialNumber:"",
            workOrder:"",
            eventType:"",
            segment:"",
            segmentResult:"",
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.active = true;
        this.activeQuery = true;
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalLogEventGridData = [];
        this.currentLogEventGridResults = [];
        this.currentRecordIndex = -1;
        this.currentLogEventIndex = -1;
        this.currentSelectedLogEvent = null;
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

    setOriginalGridData(originalGridData: SnLogEventSummaryDTO[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: SnLogEventSummaryDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: SnLogEventSummaryDTO) {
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
            partNumber:"",
            serialNumber:"",
            workOrder:"",
            eventType:"",
            segment:"",
            segmentResult:"",
        };
        this.userData = {
            active: true,
            partNumber:"",
            serialNumber:"",
            workOrder:"",
            eventType:"",
            segment:"",
            segmentResult:"",
        };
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

    setUiConfig ( type ) {
        this.uiConfig = type;
    }

    getUiConfig () {
        return this.uiConfig;
    }

    getOriginalLogEventGridData(): SnLogEventDTO[] {
        return this.originalLogEventGridData;
    }

    setOriginalLogEventGridData(value: SnLogEventDTO[]) {
        this.originalLogEventGridData = value;
    }

    getCurrentLogEventGridResults(): SnLogEventDTO[] {
        return this.currentLogEventGridResults;
    }

    setCurrentLogEventGridResults(value: SnLogEventDTO[]) {
        this.currentLogEventGridResults = value;
    }

    getCurrentSelectedLogEvent(): SnLogEventDTO {
        return this.currentSelectedLogEvent;
    }

    setCurrentSelectedLogEvent(value: SnLogEventDTO) {
        this.currentSelectedLogEvent = value;
    }

    getCurrentLogEventIndex(): number {
        return this.currentLogEventIndex;
    }

    setCurrentLogEventIndex(value: number) {
        this.currentLogEventIndex = value;
    }
}


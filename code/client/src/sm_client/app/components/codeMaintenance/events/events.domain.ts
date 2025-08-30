// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { DomainInterface } from '../../../interfaces/domain.interface';
import {SnEvent} from "src/sm_client/app/common/dataservice/domain/snEvent.model";

export type EventsDomainEventTypes = DomainEventTypes
    | 'SAVE_CONFIGURATION'
    | 'UI_CONFIG_EDITED'
    | 'UI_CONFIG_LOADED'
    | 'SAVE_DATA';

@Injectable({
    providedIn: 'root',
})
export class EventsDomain extends EventQueueService<EventsDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<SnEvent, EventsDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (SnEvent) [];
    recordEdited: boolean;
    currentSelectedRecord: SnEvent;
    originalGridData: (SnEvent) [];
    newRecord: boolean;
    queryData: { active: boolean; usingChildren: boolean;eventType: string; description: string;};
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;

    accessType: string;
    saveDataDisable: boolean;
    createNewDisable: boolean;
    deleteDisable: boolean;

    constructor () {
        super();
        this.buIndependent = true;
        this.menuAccessKey = 'SNfrmSnEvents214';
        this.tabInfoList = this.getCustomTabInfoList();
        this.clear();
    }

    onBusinessUnitUpdated(queryData: any) {
        this.businessUnit = queryData.businessUnit
    }

    shouldClear(queryData: any): boolean {
        return !this.isBuIndependent() && (!queryData || !this.businessUnit || this.businessUnit !== queryData.businessUnit);
    }

    getCustomTabInfoList() {
        return [
            {
                "name": "query",
                "url": "app.codemaintenance.events.eventsquery",
                "title": "QUERY"
            },
            {
                "name": "list",
                "url": "app.codemaintenance.events.eventslist",
                "title": "LIST"
            },
            {
                "name": "formView",
                "url": "app.codemaintenance.events.eventsformview",
                "title": "EVENTS"
            },
            {
                "name": "partNumberRelation",
                "url": "app.codemaintenance.events.eventspartnumberrelation",
                "title": "PART_NUMBER_RELATION"
            },
            {
                "name": "segmentRelation",
                "url": "app.codemaintenance.events.eventssegmentrelation",
                "title": "SEGMENT_RELATION"
            },
            {
                "name": "eventsUiConfig",
                "url": "app.codemaintenance.events.eventsuiconfig",
                "title": "UI_CONFIG"
            }
        ]
    }

    clear () {
        this.queryData = {
            active: true,
            usingChildren: false,
            eventType: "",
            description: "",
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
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

    setOriginalGridData(originalGridData: SnEvent[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: SnEvent[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: SnEvent) {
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

    getNewRecord(queryData: any) {
        return {
            "whoModified": queryData.loginId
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
            usingChildren : false,
            eventType: "",
            description: ""
        };
    }

}

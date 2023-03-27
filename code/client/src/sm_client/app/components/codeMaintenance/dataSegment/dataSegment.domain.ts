// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { TempEmptyModel } from '../../../common/dataservice/domain/tempEmptyModel.model';
import { DomainEventTypes } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';

export type DataSegmentDomainEventTypes = DomainEventTypes
        | 'CANCEL_DATA'
        | 'CREATE_SEGMENT'
        | 'DELETE_SEGMENT'
        | 'LANGUAGE_READY'
        | 'SAVE_DATA'
        | 'SEGMENT_RECORD_CHANGED'
        | 'UPDATE_LANG';

@Injectable({
  providedIn: 'root',
})
export class DataSegmentDomain extends EventQueueService<DataSegmentDomainEventTypes, any> implements DomainInterface {
    businessUnit                : string;
    createNewDisable            : boolean;
    currentGridResults          : (TempEmptyModel) [];
    currentRecordIndex          : number;
    currentSelectedDataSegment  : CustomElementDTO | any;
    currentSelectedRecord       : TempEmptyModel;
    customDataCalcGridData      : any;
    dataSegmentGridData         : CustomElementDTO[];
    dataGrid                    : GridComponent;
    deleteDisable               : boolean;
    disableNavigation           : boolean;
    disableReactivate           : boolean;
    elementType                 : string;
    firstLoad                   : boolean;
    gridSettings                : any;
    label                       : string;
    mapSource                   : any;
    memoMap                     : any;
    menuAccessKey               : string;
    newRecord                   : boolean;
    originalGridData            : (TempEmptyModel) [];
    queryData: {
        active: boolean;
        usingChildren: boolean;
    };
    recordAssetGroupsGridData   : any;
    recordEdited                : boolean;
    retrievalMethods            : any;
    saveDataDisable             : boolean;
    viewOnly                    : boolean;

    constructor () {
        super();
        this.menuAccessKey = 'ACfrmAcTempEmpty330';
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
        this.customDataCalcGridData = [];
        this.dataSegmentGridData = [];
        this.mapSource = [];
        this.memoMap = new Map();
        this.originalGridData = [];
        this.retrievalMethods = [
            { "method": "Entry" },
            { "method": "Formula" },
            { "method": "Polling" },
            { "method": "Static" },
            { "method": "Text" }
        ];
        this.clearFlags();
        this.clearQueryData();
    }
    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.viewOnly = true;
    }
    clearQueryData(){
        this.queryData = {
            active: true,
            usingChildren : false
        };
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }
    setCurrentGridResults(currentGridResults: TempEmptyModel[]) {
        this.currentGridResults = currentGridResults;
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }
    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecord;
    }
    setCurrentSelectedRecord(currentSelectedRecord: TempEmptyModel) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setDataGrid(dataGrid: GridComponent) {
        this.dataGrid = dataGrid;
    }
    getDataGrid() {
        return this.dataGrid;
    }

    getGridSetting() {
        return this.gridSettings;
    }
    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    getNewRecord(userData: any) {
        return {
            "whoModified": userData.loginId
        };
    }

    setNewRecord(newRecord: boolean) {
        this.newRecord = newRecord;
    }
    isNewRecord() {
        return this.newRecord;
    }

    getOriginalGridData() {
        return this.originalGridData;
    }
    setOriginalGridData(originalGridData: TempEmptyModel[]) {
        this.originalGridData = originalGridData;
    }

    getMenuAccessKey() {
        return this.menuAccessKey;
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
}

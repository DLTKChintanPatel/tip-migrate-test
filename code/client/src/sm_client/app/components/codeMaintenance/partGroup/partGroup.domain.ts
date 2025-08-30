// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { PartGroupDTO } from 'src/sm_client/app/common/dataservice/dto/partGroupDTO.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type PartGroupDomainEventTypes = DomainEventTypes | 'SAVE_DATA' | 'DELETE_DATA' | 'CREATE_DATA' | 'CANCEL_DATA';

@Injectable({
  providedIn: 'root',
})
export class PartGroupDomain extends EventQueueService<PartGroupDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<PartGroupDTO, PartGroupDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (PartGroupDTO) [];
    recordEdited: boolean;
    currentSelectedRecord: PartGroupDTO;
    originalGridData: (PartGroupDTO) [];
    newRecord: boolean;
    queryData: { 
        active: boolean;
        usingChildren: boolean;
        partGroup: string,
        partGroupDesc: string,
        clauseCode: string,
    };
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;

    saveDataDisable: boolean;
    recordEditing: boolean;
    deleteDisable: boolean;

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'MDfrmPartGroup953';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.codemaintenance.partgroup", "PART_GROUP");
        let additionalTab = {
            "name":   "clauseIdRelation",
            "url":    "app.codemaintenance.partgroup.partgroupclausecoderelation",
            "title":  "CLAUSE_ID_RELATION"
        };
        this.tabInfoList.push(additionalTab);
        this.clear();
    }

    onBusinessUnitUpdated(queryData: any) {
        this.businessUnit = queryData.businessUnit
    }

    shouldClear(queryData: any): boolean {
        return !this.isBuIndependent() && (!queryData || !this.businessUnit || this.businessUnit !== queryData.businessUnit);
    }

    clear () {
        this.queryData = {
            active: true,
            usingChildren: false,
            partGroup: null,
            partGroupDesc: null,
            clauseCode: null,
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = {};
        this.saveDataDisable = true;
        this.gridSettings = {};
        this.currentRecordIndex = -1;
        this.viewOnly = false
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

    setOriginalGridData(originalGridData: PartGroupDTO[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: PartGroupDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: PartGroupDTO) {
        this.currentSelectedRecord = currentSelectedRecord || {};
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
            "whoModified": queryData.loginId,
            "businessUnit": queryData.businessUnit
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
            partGroup: null,
            partGroupDesc: null,
            clauseCode: null,
        };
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
}

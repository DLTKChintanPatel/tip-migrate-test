// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { AssetStatusResponseDTO } from 'src/sm_client/app/common/dataservice/dto/AssetStatusResponseDTO.model';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type AssetStatusDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class AssetStatusDomain extends EventQueueService<AssetStatusDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<AssetStatusResponseDTO, AssetStatusDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (AssetStatusResponseDTO) [];
    recordEdited: boolean;
    currentSelectedRecord: AssetStatusResponseDTO;
    originalGridData: (AssetStatusResponseDTO) [];
    newRecord: boolean;
    queryData: {
        active: boolean,
        usingChildren: boolean,
        gtStatusCode: string,
        statusDesc: string,
        preventModUsage: boolean,
        preventTransChkOut: boolean,
        recalcCalDueChkOutEmp: boolean,
        recalcCalDueChkOutSup: boolean,
        recalcCalDueTransOut: boolean,
        preventToolsFromReport: boolean,
    };
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;

    constructor () {
        super();

        this.buIndependent = false;
        this.menuAccessKey = 'GTfrmGtStatusCodes262';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.codemaintenance.assetstatus", "ASSET_STATUS");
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
            usingChildren: false,
            gtStatusCode: "",
            statusDesc: "",
            preventModUsage: null,
            preventTransChkOut: null,
            recalcCalDueChkOutEmp: null,
            recalcCalDueChkOutSup: null,
            recalcCalDueTransOut: null,
            preventToolsFromReport: null,
        };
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

    setOriginalGridData(originalGridData: AssetStatusResponseDTO[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: AssetStatusResponseDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: AssetStatusResponseDTO) {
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
            "revisedBy":              userData.loginId,
            "businessUnit":           userData.businessUnit,
            "preventModUsage":        "F",
            "preventTransChkOut":     "F",
            "recalcCalDueChkOutEmp":  "F",
            "recalcCalDueChkOutSup":  "F",
            "recalcCalDueTransOut":   "F",
            "preventToolsFromReport": "F",
            "preventCalib":           "F",
            "status":                 "A"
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
            gtStatusCode: "",
            statusDesc: "",
            preventModUsage: null,
            preventTransChkOut: null,
            recalcCalDueChkOutEmp: null,
            recalcCalDueChkOutSup: null,
            recalcCalDueTransOut: null,
            preventToolsFromReport: null,
        };
    }

}

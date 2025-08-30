// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GLocationCodes } from 'src/sm_client/app/common/dataservice/domain/GLocationCodes.model';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type LocationCodeDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class LocationCodeDomain extends EventQueueService<LocationCodeDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GLocationCodes, LocationCodeDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (GLocationCodes) [];
    recordEdited: boolean;
    currentSelectedRecord: GLocationCodes;
    originalGridData: (GLocationCodes) [];
    newRecord: boolean;
    queryData: QueryType;
    userData: QueryType;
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
        this.menuAccessKey = 'MDfrmLocation953';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.codemaintenance.locationcode", "LOCATION_CODE");
        this.tabInfoList.push(this.getAdditionalTabInfo());
        this.clear();
    }

    getAdditionalTabInfo() {
         return {
            "name":   "LocationToBinLocation",
            "url":    "app.codemaintenance.locationcode.locationcodebinlocation",
            "title":  "LOCATION_TO_BIN_LOCATION"
        }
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
        this.userData = {
            active: true,
            usingChildren: false
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = {};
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

    setOriginalGridData(originalGridData: GLocationCodes[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: GLocationCodes[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GLocationCodes) {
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
            "whoModified": userData.loginId,
            "businessUnit":      userData.businessUnit,
            "appliesToAm":       "F",
            "appliesToCa":       "F",
            "appliesToCh":       "F",
            "appliesToGt":       "F",
            "appliesToIp":       "F",
            "appliesToNc":       "F",
            "appliesToRi":       "F",
            "appliesToTm":       "F",
            "appliesToDm":       "F",
            "appliesToSn":       "F",
            "appliesToIm":       "F",
            "fromHost":          "F",
            "useLocToBinLocRel": "F",
            "locateCode":        "",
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
        this.userData = {
            active: true,
            usingChildren : false
        };
    }

}

interface QueryType {
    locateCode?: string;
    locateCodeDesc?: string;
    primaryLocationContact?: string;
    secondaryLocationContact?: string;
    alternateLocationContact?: string;
    useLocToBinLocRel?: string;
    appliesToAm?: string;
    appliesToCa?: string;
    appliesToCh?: string;
    appliesToDm?: string;
    appliesToGt?: string;
    appliesToTcm?: string;
    appliesToIp?: string;
    appliesToNc?: string;
    appliesToRi?: string;
    appliesToSn?: string;
    appliesToTm?: string;
    active?: boolean;
    usingChildren?: boolean;

}

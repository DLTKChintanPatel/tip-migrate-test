// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import {EventQueueService} from '../../../appEvent/event.queue.service';
import { GCountryCode } from 'src/sm_client/app/common/dataservice/domain/gCountryCode.model';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type CountryCodeDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class CountryCodeDomain extends EventQueueService<CountryCodeDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GCountryCode, CountryCodeDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (GCountryCode) [];
    recordEdited: boolean;
    currentSelectedRecord: GCountryCode;
    originalGridData: (GCountryCode) [];
    newRecord: boolean;
    queryData: { active: boolean; countryName: string; countryCode: string};
    userData: { active: boolean; countryName: string; countryCode: string; rstatus?: string};
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;

    constructor () {
        super();
        this.buIndependent = true;
        this.menuAccessKey = 'ACfrmAcCountryCode330';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.codemaintenance.countrycode", "COUNTRY_CODE");
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear () {
        this.queryData = {
            active: true,
            countryName: null,
            countryCode: null
        };
        this.userData = {
            active: true,
            countryName: null,
            countryCode: null
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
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

    setOriginalGridData(originalGridData: GCountryCode[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: GCountryCode[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GCountryCode) {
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
            countryName: null,
            countryCode: null
        };
        this.userData = {
            active: true,
            countryName: null,
            countryCode: null
        };
    }

}

// LINT_TAG 9053CC30D4BA95C4F816B7A6CF459EE30B072DB477E2EB35F78C23163D5CD944
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Injectable } from '@angular/core';
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { EventQueueService } from '../../../appEvent/event.queue.service';
import * as lodash from 'lodash';
import { AmPfCodes } from 'src/sm_client/app/common/dataservice/domain/amPfCodes.model';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

const AP = new WeakMap();

export type AmPassFailCodeDomainEventTypes =  DomainEventTypes;

@Injectable({
    providedIn: 'root',
})

export class AmPassFailCodeDomain extends EventQueueService<AmPassFailCodeDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<AmPfCodes, AmPassFailCodeDomainEventTypes> {
    active: boolean;
    queryData: {
        usingChildren: boolean,
        [key: string]: any;
    };
    userData: {
        usingChildren: boolean,
        [key: string]: any;
    };
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    businessUnit: any;
    currentRecordIndex: number;
    currentRowIndex: any;
    dataGrid: GridComponent;
    viewOnly: boolean;
    gridSettings: any;
    currentAmPfRecord: any;
    recordChanged: boolean;
    notCurBU: boolean;
    currentGridResults: (AmPfCodes) [];
    currentSelectedRecord: AmPfCodes;
    originalGridData: (AmPfCodes) [];
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    statusOptions: { id: string; name: string; }[];

    constructor() {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'AMfrmAmPassFailCodes398';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.ampassfailcode", "PASS_FAIL_CODES");
        this.statusOptions = [{
            "id": '',
            "name": ''
        }, {
            "id": 'P',
            "name": 'Pass'
        }, {
            "id": 'F',
            "name": 'Fail'
        }, {
            "id": 'N',
            "name": 'N/A'
        }];
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }
    
    clear () {
        AP.set(this, {});
        this.queryData = {
            usingChildren: false,
            active: true
        };
        this.userData = {
            usingChildren: false,
            active: true
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
    }

    markChanged() {
        this.recordChanged = true;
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

    setOriginalGridData(originalGridData: AmPfCodes[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: AmPfCodes[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: AmPfCodes) {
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
            "businessUnit":         userData.businessUnit,
            "rstatus":              'A',
            "revisedBy":            userData.loginId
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
            usingChildren: false,
            active: true
        };
        this.userData = {
            usingChildren: false,
            active: true
        };
    }

}

export default AmPassFailCodeDomain;
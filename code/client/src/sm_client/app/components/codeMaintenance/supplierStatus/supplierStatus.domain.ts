// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { SrValidStatus } from 'src/sm_client/app/common/dataservice/domain/SrValidStatus.model';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type SupplierStatusDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class SupplierStatusDomain extends EventQueueService<SupplierStatusDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<SrValidStatus, SupplierStatusDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (SrValidStatus) [];
    recordEdited: boolean;
    currentSelectedRecord: SrValidStatus;
    originalGridData: (SrValidStatus) [];
    newRecord: boolean;
    queryData: {
        active: boolean;
        usingChildren: boolean;
        statusCode: string;
        supplierStatus: string;
        statusDesc: string;
        appliesToSupplier: boolean;
        appliesToPart: boolean;
        appliesToCommodity: boolean;
    };
    userData: {
        active: boolean;
        usingChildren: boolean;
        statusCode: string;
        supplierStatus: string;
        statusDesc: string;
        appliesToSupplier: boolean;
        appliesToPart: boolean;
        appliesToCommodity: boolean;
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
        this.menuAccessKey = 'SRfrmSrStatus467';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.codemaintenance.supplierstatus", "SUPPLIER_STATUS");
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
            statusCode: "",
            supplierStatus: "",
            statusDesc: "",
            appliesToSupplier: null,
            appliesToPart: null,
            appliesToCommodity: null,
        };
        this.userData = {
            active: true,
            usingChildren: false,
            statusCode: "",
            supplierStatus: "",
            statusDesc: "",
            appliesToSupplier: null,
            appliesToPart: null,
            appliesToCommodity: null,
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

    setOriginalGridData(originalGridData: SrValidStatus[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: SrValidStatus[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: SrValidStatus) {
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
            "revisedBy": userData.loginId,
            "businessUnit": userData.businessUnit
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
            statusCode: "",
            supplierStatus: "",
            statusDesc: "",
            appliesToSupplier: null,
            appliesToPart: null,
            appliesToCommodity: null,
        };
    }

}

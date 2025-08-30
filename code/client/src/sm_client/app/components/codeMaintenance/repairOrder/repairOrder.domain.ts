'use strict';
import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import * as lodash from 'lodash';
import { GRepairOrders } from 'src/sm_client/app/common/dataservice/domain/gRepairOrders.model';
import { GWorkOrders } from 'src/sm_client/app/common/dataservice/domain/gWorkOrders.model';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type RepairOrderDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class RepairOrderDomain extends EventQueueService<RepairOrderDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GRepairOrders, RepairOrderDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (GRepairOrders) [];
    recordEdited: boolean;
    currentSelectedRecord: GRepairOrders;
    record: GRepairOrders;
    originalGridData: (GRepairOrders) [];
    newRecord: boolean;
    queryData: RepairOrderQueryData;
    userData: RepairOrderQueryData;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    partNumberMRUValues: string[];
    customerNumberMRUValues: string[];
    customTabSettings: CustomTabInfoListSettings;
    workOrderGridState: any;
    originalWorkOrdersGridData: GWorkOrders[];
    currentSelectedWorkOrderRecord: GWorkOrders;
    currentWorkOrderRecordIndex: Number;

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'MDfrmRepairOrders953';
        this.customTabSettings = this.getTabSettings();
        this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList("app.codemaintenance.repairorder", this.customTabSettings);
        this.clear();
    }

    getTabSettings(): CustomTabInfoListSettings {
        return [
            {
                title:  'QUERY',
                url:    'query',
                name:   CODE_MAINTENANCE_TABS.QUERY,
            },
            {
                title:  'LIST',
                url:    'list',
                name:   CODE_MAINTENANCE_TABS.LIST,
            },
            {
                title:  'REPAIR_ORDER',
                url:    'formview',
                name:   CODE_MAINTENANCE_TABS.FORM_VIEW,
            },
            {
                title:  'WORK_ORDERS',
                url:    'workorders',
                name:   'workorders',
            }]
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedWorkOrderRecord = {};
        this.currentSelectedRecord = {};
        this.record = {};
        this.clearQueryData();
    }

    getWorkOrderGridState() {
        return this.workOrderGridState;
    }

    setWorkOrderGridState(workOrderGridState: any): void {
        this.workOrderGridState = workOrderGridState;
    }

    getCurrentSelectedWorkOrderRecord() {
        return this.currentSelectedWorkOrderRecord;
    }

    setCurrentSelectedWorkOrderRecord(currentSelectedWorkOrderRecord: GWorkOrders) {
        this.currentSelectedWorkOrderRecord = currentSelectedWorkOrderRecord;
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

    setOriginalGridData(originalGridData: GRepairOrders[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: GRepairOrders[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GRepairOrders) {
        this.currentSelectedRecord = currentSelectedRecord;
        this.record = lodash.cloneDeep(this.currentSelectedRecord);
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

    getNewRecord(userData: any): GRepairOrders {
        return {
            businessUnit:        userData.businessUnit,
            RStatus:             "A",
            customerNumber:      userData.restrictCustomer ? userData.restrictCustomer : ""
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
            usingChildren: false,
            // customerNumber: this.userData.restrictCustomer
        };
        this.userData = {
            active: true,
            usingChildren: false,
            // customerNumber: this.userData.restrictCustomer
        };
    }
}

interface RepairOrderQueryData {
    active?: boolean; 
    usingChildren?: boolean;
    repairNumber?: string;
    partNumber?: string;
    partRevision?: string;
    serialNumber?: string;
    problemDescription?: string;
    customerNumber?: string;
    serviceRequestNumber?: string;
    requestType?: string;
    dateCreated?: Date;
    dateClosed?: Date;
    resolveByDate?: Date;
    promiseDate?: Date;
    unitOfMeasure?: string;
    quantity?: number;
    qtyReceived?: number;
    qtyShipped?: number;
    qtyInWip?: number;
}

'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { GCustomer } from "src/sm_client/app/common/dataservice/domain/gCustomer.model";
import {GCustomerSites} from "src/sm_client/app/common/dataservice/domain/gCustomerSites.model";
import {CustomerPartNumberRelDTO} from "src/sm_client/app/common/dataservice/dto/customerPartNumberRelDTO.model";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CustomerMasterQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customerMasterQueryRequestDTO.model';

export type CustomerMasterDomainEventTypes = DomainEventTypes | "SET_CURRENT_SCREEN";

@Injectable({
    providedIn: 'root',
})
export class CustomerMasterDomain extends EventQueueService<CustomerMasterDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GCustomer, CustomerMasterDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (GCustomer) [];
    recordEdited: boolean;
    currentSelectedRecord: GCustomer;
    originalGridData: (GCustomer) [];
    newRecord: boolean;
    queryData: CustomerMasterQuery;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    selectedCustomerSiteData: GCustomerSites[];
    selectedCustomerPartRel: CustomerPartNumberRelDTO[];
    agencyCodeList: {id: string}[];

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'MDfrmCustomerMaster953';
        this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList("/app/codemaintenance/customermaster", this.getCustomTabInfoList());
        this.agencyCodeList = this.getAgencyCodeList();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.clearQueryData();
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
    }

    getCustomTabInfoList() {
        return [
            {
                "name": "queryTab",
                "url": "query",
                "title": "QUERY"
            },
            {
                "name": "listTab",
                "url": "list",
                "title": "LIST"
            },
            {
                "name": "generalTab",
                "url": "general",
                "title": "GENERAL"
            },
            {
                "name": "addressTab",
                "url": "address",
                "title": "ADDRESS"
            },
            {
                "name": "contactTab",
                "url": "contact",
                "title": "CONTACT"
            },
            {
                "name": "partNumberRelationTab",
                "url": "partnumber",
                "title": "PART_NUMBER_RELATION"
            }
        ]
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

    setOriginalGridData(originalGridData: GCustomer[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: GCustomer[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GCustomer) {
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

    clearQueryData() {
        this.queryData = {
            active: true,
            usingChildren : false
        };
    }

    getAgencyCodeList() {
        return [
            { "id": "D" },
            { "id": "LB" },
            { "id": "LD" },
            { "id": "LH" },
            { "id": "0" },
            { "id": "1" },
            { "id": "2" },
            { "id": "3" },
            { "id": "4" },
            { "id": "5" },
            { "id": "6" },
            { "id": "7" },
            { "id": "8" },
            { "id": "9" }
        ];
    }
}

export interface CustomerMasterQuery extends Omit<CustomerMasterQueryRequestDTO, "appliesToFracas"> {
    active?: boolean;
    usingChildren?: boolean;
    appliesToFracas?: boolean;
}
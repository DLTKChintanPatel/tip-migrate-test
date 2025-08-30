// LINT_TAG D9171EBF7C8716B671C4067CBF5CFDFD5101E408B78E287FBEB776239503A273
'use strict';
import { Injectable } from '@angular/core';
// TODO: Fix hlog import - import $log from "hlog";
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { ChCustomerType } from 'src/sm_client/app/common/dataservice/domain/chCustomerType.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DomainInterface } from "../../../interfaces/domain.interface";

const AP = new WeakMap();

export type DomainEventTypes = 'CUSTOMER_TYPE_RECORD_CHANGED' | 'SAVE_CUSTOMER_TYPE_CHANGES';

@Injectable({
    providedIn: 'root',
})

export class CustomerTypeDomain extends EventQueueService<DomainEventTypes, any> implements DomainInterface {
    recordEdited: boolean;
    newRecord: boolean;
    currentRecordIndex: number;
    currentSelectedRecord: ChCustomerType;
    originalGridData: (ChCustomerType)[];
    originalGridDataResults: (ChCustomerType)[];
    isScreenReadOnly: boolean;
    queryData: {
        active: boolean,
        usingChildren: boolean,
        customerType: string,
        customerTypeDesc: string,
    }
    userData: {
        active: boolean,
        usingChildren: boolean,
        customerType: string,
        customerTypeDesc: string,
    };
    businessUnit: string;
    saveDataDisable: boolean;
    mapSource: any;
    gridSettings: any;
    dataGrid: GridComponent;
    constructor () {
        super();
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.recordEdited = false;
        this.newRecord = false;
        this.currentSelectedRecord = {};
        this.currentRecordIndex = 0;
        this.originalGridData = [];
        this.originalGridDataResults = [];
        this.isScreenReadOnly = false;
        this.queryData = {
            active:        true,
            usingChildren: false,
            customerType: "",
            customerTypeDesc: "",
        };
        this.userData = {
            active:        true,
            usingChildren: false,
            customerType: "",
            customerTypeDesc: "",
        };
    }

    createMapSource() {
        this.mapSource = {
            "store":    this.originalGridData.slice(),
            "paginate": false
        }
    }
    
    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentGridResults() {
        return this.originalGridDataResults;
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

    setOriginalGridData(originalGridData: any[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: any[]) {
        this.originalGridDataResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: any) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }
}
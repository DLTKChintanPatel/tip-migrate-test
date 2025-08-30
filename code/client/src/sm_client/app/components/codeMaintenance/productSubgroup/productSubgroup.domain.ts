// LINT_TAG 238659A1C47249832975794950B5DEA65428BE5B3D4DC71ED346CB9D6A82B4A0
'use strict';

import {Injectable} from "@angular/core";
import {EventQueueService} from "../../../appEvent/event.queue.service";
import {ChProductSubgroup} from "src/sm_client/app/common/dataservice/domain/chProductSubgroup.model";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { DomainInterface } from "../../../interfaces/domain.interface";

export type ProductSubgroupDomainEventTypes =
    'RECORD_CHANGED' |
    'DELETE_DATA' |
    'CREATE_DATA' |
    'CANCEL_DATA' |
    'VALIDATE_SAVE_DATA' |
    'SAVE_DATA';

@Injectable({
    providedIn: 'root',
})

export class ProductSubgroupDomain extends EventQueueService<ProductSubgroupDomainEventTypes, any> implements DomainInterface {
    active: boolean;
    queryData: {
        usingChildren: boolean,
        productSubgroup: string,
        productSubgroupDesc: string
    };
    userData: {
        usingChildren: boolean,
        productSubgroup: string,
        productSubgroupDesc: string
    };
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    originalGridData: ChProductSubgroup [];
    gridDataResults: ChProductSubgroup [];
    productSubgroupGridState: any;
    currentRecordIndex: number;
    currentSelectedRecord: ChProductSubgroup;
    businessUnit: string;
    viewOnly: boolean;
    dataGrid: GridComponent;
    constructor () {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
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

    clear () {
        this.active = true;
        this.queryData = {
            usingChildren: false,
            productSubgroup: "",
            productSubgroupDesc: ""
        };
        this.userData = {
            usingChildren: false,
            productSubgroup: "",
            productSubgroupDesc: ""
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.productSubgroupGridState = {};
        this.gridDataResults = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
    }

    getCurrentSelectedRecord(): any {
        return this.currentSelectedRecord;
    }

    setCurrentSelectedRecord(currentSelectedRecord: any): void {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    getOriginalGridData(): any {
        return this.originalGridData;
    }

    setOriginalGridData(originalGridData: any): void {
        this.originalGridData = originalGridData;
    }

    getOriginalGridDataResults(): any {
        return this.gridDataResults;
    }

    setOriginalGridDataResults(gridDataResults: any): void {
        this.gridDataResults = gridDataResults;
    }

    getCurrentRecordIndex(): number {
        return this.currentRecordIndex;
    }

    setCurrentRecordIndex(currentRecordIndex: number): void {
        this.currentRecordIndex = currentRecordIndex;
    }

    getProductSubgroupGridState(): any {
        return this.productSubgroupGridState;
    }

    setProductSubgroupGridState(productSubgroupGridState: any): void {
        this.productSubgroupGridState = productSubgroupGridState;
    }
}

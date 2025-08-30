// LINT_TAG C4F58DF3AE314871DA4D4A04F2255E4C31A2AF050494EDE01E50A3C5ADA717D1
'use strict';

import {Injectable} from "@angular/core";
import {EventQueueService} from "../../../appEvent/event.queue.service";
import {GWorkOrderType} from "src/sm_client/app/common/dataservice/domain/gWorkOrderType.model";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { DomainInterface } from "../../../interfaces/domain.interface";

export type WorkOrderTypeEventTypes =
    'RECORD_CHANGED' |
    'DELETE_DATA' |
    'CREATE_DATA' |
    'CANCEL_DATA' |
    'VALIDATE_SAVE_DATA' |
    'SAVE_DATA';

@Injectable({
    providedIn: 'root',
})

export class WorkOrderTypeDomain extends EventQueueService<WorkOrderTypeEventTypes, any> implements DomainInterface {
    currentRecordIndex: number;
    gridDataResults: (GWorkOrderType) [];
    recordEdited: boolean;
    currentSelectedRecord: GWorkOrderType;
    originalGridData: (GWorkOrderType) [];
    newRecord: boolean;
    saveDataDisable: boolean;
    queryData: {
        usingChildren: boolean;
        [key: string]: any;

    };
    userData: {
        usingChildren: boolean;
        [key: string]: any;

    };
    businessUnit: string;
    firstLoad: boolean;
    dataGrid: GridComponent;
    active: boolean;
    workOrderTypeGridState: any;
    viewOnly: boolean;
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
            workOrderType: "",
            workOrderTypeDesc: ""
        };
        this.userData = {
            usingChildren: false,
            workOrderType: "",
            workOrderTypeDesc: ""
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.workOrderTypeGridState = {};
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

    getWorkOrderTypeGridState(): any {
        return this.workOrderTypeGridState;
    }

    setWorkOrderTypeGridState(workOrderTypeGridState: any): void {
        this.workOrderTypeGridState = workOrderTypeGridState;
    }
}
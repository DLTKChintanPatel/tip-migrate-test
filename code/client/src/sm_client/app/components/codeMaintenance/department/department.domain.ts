// LINT_TAG 266A900171618F242A6E52327083273D6395672CFBE26FA22FE24DD4C9971439
'use strict';

import {Injectable} from "@angular/core";
import {EventQueueService} from "../../../appEvent/event.queue.service";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GDepartments} from "src/sm_client/app/common/dataservice/domain/gDepartments.model";
import { DomainInterface } from "../../../interfaces/domain.interface";

export type DepartmentDomainEventTypes =
    'RECORD_CHANGED' |
    'DELETE_DATA' |
    'CREATE_DATA' |
    'CANCEL_DATA' |
    'VALIDATE_SAVE_DATA' |
    'SAVE_DATA';

@Injectable({
    providedIn: 'root',
})

export class DepartmentDomain extends EventQueueService<DepartmentDomainEventTypes, any> implements DomainInterface {
    active: boolean;
    queryData: {
        deptNumber: string,
        deptCode: string,
        deptName: string
    };
    userData: {
        deptNumber: string,
        deptCode: string,
        deptName: string
    };
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    originalGridData: GDepartments [];
    gridDataResults: GDepartments [];
    departmentGridState: any;
    currentRecordIndex: number;
    currentSelectedRecord: GDepartments;
    businessUnit: string;
    viewOnly: boolean;
    includeChild: boolean;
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
        this.includeChild = false;
        this.queryData = {
            deptNumber: "",
            deptCode: "",
            deptName: ""
        };
        this.userData = {
            deptNumber: "",
            deptCode: "",
            deptName: ""
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.gridDataResults = [];
        this.departmentGridState = {};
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

    getDepartmentGridState(): any {
        return this.departmentGridState;
    }

    setDepartmentGridState(departmentGridState: any): void {
        this.departmentGridState = departmentGridState;
    }
}

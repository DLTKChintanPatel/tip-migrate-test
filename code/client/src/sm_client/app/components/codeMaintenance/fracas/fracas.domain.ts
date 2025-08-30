// LINT_TAG D984302FF4695927F25A568BB233B84FE81BB4213462FF1F89247DE44F4769D
'use strict';
import {Injectable} from "@angular/core";
import {EventQueueService} from "../../../appEvent/event.queue.service";
import {GFracasIdentifier} from "src/sm_client/app/common/dataservice/domain/gFracasIdentifier.model";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { DomainInterface } from "../../../interfaces/domain.interface";

export type FracasDomainEventTypes =
    'RECORD_CHANGED' |
    'VALIDATE_SAVE_DATA' |
    'SAVE_DATA' |
    'CANCEL_DATA' |
    'CREATE_DATA' |
    'DELETE_DATA';

@Injectable({
    providedIn: 'root',
})
export class FracasDomain extends EventQueueService<FracasDomainEventTypes, any> implements DomainInterface {
    active: boolean;
    queryData: {fracasIdentifier: string; description: string; usingChildren: boolean};
    userData: {fracasIdentifier: string; description: string; usingChildren: boolean};
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    originalGridData: (GFracasIdentifier) [];
    fracasGridState: any;
    gridDataResults: (GFracasIdentifier) [];
    currentRecordIndex: number;
    currentSelectedRecord: (GFracasIdentifier);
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
            fracasIdentifier: "",
            description: "",
            usingChildren: false
        };
        this.userData = {
            fracasIdentifier: "",
            description: "",
            usingChildren: false
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.fracasGridState = {};
        this.gridDataResults = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
    }

    getCurrentSelectedRecord(): any {
        return this.currentSelectedRecord;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GFracasIdentifier): void {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    getOriginalGridData(): any {
        return this.originalGridData;
    }

    setOriginalGridData(originalGridData: GFracasIdentifier[]): void {
        this.originalGridData = originalGridData;
    }

    getOriginalGridDataResults(): any {
        return this.gridDataResults;
    }

    setOriginalGridDataResults(gridDataResults: GFracasIdentifier[]): void {
        this.gridDataResults = gridDataResults;
    }

    getCurrentRecordIndex(): number {
        return this.currentRecordIndex;
    }

    setCurrentRecordIndex(currentRecordIndex: number): void {
        this.currentRecordIndex = currentRecordIndex;
    }

    getFracasGridState(): any {
        return this.fracasGridState;
    }

    setFracasGridState(fracasGridState: any): void {
        this.fracasGridState = fracasGridState;
    }
}
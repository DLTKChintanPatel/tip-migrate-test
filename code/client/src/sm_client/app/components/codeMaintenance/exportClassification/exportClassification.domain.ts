// LINT_TAG 6B161E5DF70D341F13E0E9358FE119A819DEEAD1AA0FB9CEA9555616044BCB0C
'use strict';

import {Injectable} from "@angular/core";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {AcExportClassification} from "src/sm_client/app/common/dataservice/domain/acExportClassification.model";
import {EventQueueService} from "../../../appEvent/event.queue.service";
import { DomainInterface } from "../../../interfaces/domain.interface";

export type ExportClassificationDomainEventTypes =
    'RECORD_CHANGED' |
    'DELETE_DATA' |
    'CREATE_DATA' |
    'CANCEL_DATA' |
    'VALIDATE_SAVE_DATA' |
    'SAVE_DATA';

@Injectable({
    providedIn: 'root',
})

export class ExportClassificationDomain extends EventQueueService<ExportClassificationDomainEventTypes, any> implements DomainInterface{
    currentRecordIndex: number;
    gridDataResults: (AcExportClassification) [];
    recordEdited: boolean;
    currentSelectedRecord: AcExportClassification;
    originalGridData: (AcExportClassification) [];
    newRecord: boolean;
    saveDataDisable: boolean;
    queryData: {
        exportClassification: string,
        exportClassificationDesc: string
    };
    userData: {
        exportClassification: string,
        exportClassificationDesc: string
    };
    businessUnit: string;
    firstLoad: boolean;
    dataGrid: GridComponent;
    active: boolean;
    exportClassificationGridState: any;
    viewOnly: boolean;
    includeChild: boolean;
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
            exportClassification: "",
            exportClassificationDesc: ""
        };
        this.userData = {
            exportClassification: "",
            exportClassificationDesc: ""
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.exportClassificationGridState = {};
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

    getExportClassificationGridState(): any {
        return this.exportClassificationGridState;
    }

    setExportClassificationGridState(exportClassificationGridState: any): void {
        this.exportClassificationGridState = exportClassificationGridState;
    }
}

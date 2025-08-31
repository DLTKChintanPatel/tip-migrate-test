// LINT_TAG 7DACEFDD6BEE16C786AD89CF8D0B74AECC660D05860D27E8F871B59AFFA26B86
'use strict';
import { Injectable } from '@angular/core';
import DataSource from 'devextreme/data/data_source';
import { GProject } from 'src/sm_client/app/common/dataservice/domain/gProject.model';
import {EventQueueService} from 'src/sm_client/app/appEvent/event.queue.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";
export type ProjectDomainEventTypes = 'CREATE_PROJECT_RECORD' |
    'PROJECT_RECORD_CHANGED' |
    'DELETE_PROJECT_RECORD' |
    'SAVE_PROJECT_CHANGES' |
    'CANCEL_PROJECT_CHANGES';

const AP = new WeakMap();
@Injectable({
    providedIn: 'root',
})
export class ProjectDomain extends EventQueueService<ProjectDomainEventTypes, any> implements DomainInterface{
    memoMap: Map<any,any>;
    active: boolean;
    queryData:  Query;
    userData: Query;
    originalGridData: (GProject) [];
    currentProjectGridResults: (GProject) [];
    currentSelectedRecord: GProject;
    saveDataDisable: boolean;
    currentRecordIndex: number;
    newRecord: any;
    createNewDisable: boolean;
    deleteDisable: boolean;
    screenReadOnly: boolean;
    module: any;
    businessUnit: string;
    firstLoad: boolean;
    dataGrid: GridComponent;
    gridSettings: any;

    recordEdited: boolean;
    contractCodeOptions: string[];
    constructor() {
        super();
        this.clear();
    }
    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }
    shouldClear(userData: any): boolean {
        return !userData || !this.businessUnit || this.businessUnit !== userData.businessUnit;
    }
    getOriginalGridData() {
        return this.originalGridData;
    }
    getCurrentProjectGridResults() {
        return this.currentProjectGridResults;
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

    setOriginalGridData(originalGridData: GProject[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentProjectGridResults(currentProjectGridResults: GProject[]) {
        this.currentProjectGridResults = currentProjectGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GProject) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    clear() {
        AP.set(this, {});
        this.active = true;
        this.queryData = {
            "contractType":  '',
            "usingChildren": false,
            "project": '',
            "projectDesc": '',
            "contract": '',
            "priorityRating": ''

        };
        this.userData = {
            "contractType":  '',
            "usingChildren": false,
            "project": '',
            "projectDesc": '',
            "contract": '',
            "priorityRating": ''

        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.currentProjectGridResults = [];
        this.gridSettings = {};
        this.contractCodeOptions = [
            "",
            "DOD CONTRACT (FAR)",
            "DOD CONTRACT (NON-FAR)",
            "GRANT",
            "COOPERATIVE AGREEMENT",
            "OTHER AGREEMENT",
            "INTRAGOVERNMENTAL",
            "INTERGOVERNMENTAL",
            "MICROPURCHASE",
            "NON-DOD CONTRACT (FAR)",
            "NON-DOD CONTRACT (NON-FAR)",
            "INTERNATIONAL AGREEMENT"];
        this.contractCodeOptions = this.contractCodeOptions.sort();
        this.gridSettings = {};
    }
}
interface Query {
    active?: boolean, 
    contractType?: string, 
    usingChildren?: boolean, 
    project?: string, 
    projectDesc?: string,
    priorityRating?: any,
    contract?: any,
    appliesToFracas?: any,
}

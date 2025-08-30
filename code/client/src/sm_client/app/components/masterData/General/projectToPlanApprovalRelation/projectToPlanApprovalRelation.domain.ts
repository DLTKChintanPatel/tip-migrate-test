// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import {GenericCodeMaintenanceUtils} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import {CodeMaintenanceDomainInterface} from "../../../../interfaces/codeMaintenanceDomain.interface";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {TempEmptyModel} from "src/sm_client/app/common/dataservice/domain/tempEmptyModel.model";
import {DomainEventTypes, TabInfo} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import {EventQueueService} from "../../../../appEvent/event.queue.service";
import { GProject } from 'src/sm_client/app/common/dataservice/domain/gProject.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type ProjectToPlanApprovalRelationDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class ProjectToPlanApprovalRelationDomain extends EventQueueService<ProjectToPlanApprovalRelationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<TempEmptyModel, ProjectToPlanApprovalRelationDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (GProject) [];
    recordEdited: boolean;
    currentSelectedRecord: GProject;
    originalGridData: (GProject) [];
    newRecord: boolean;
    queryData: QueryData;
    userData: QueryData;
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

        this.menuAccessKey = 'MDfrmProjectToPlanApprovalRelation953';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.masterdata.projecttoplanapprovalrelation", "PROJECT_APPROVAL_RELATION");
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
            project: "",
            contract: "",
            priorityRating: "",
            loginId: ""
        };
        this.userData = {
            active: true,
            usingChildren: false,
            project: "",
            contract: "",
            priorityRating: "",
            loginId: ""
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

    setOriginalGridData(originalGridData: GProject[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: GProject[]) {
        this.currentGridResults = currentGridResults;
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

    clearQueryData(){
        this.queryData = {
            active: true,
            usingChildren : false,
            project: "",
            contract: "",
            priorityRating: "",
            loginId: ""
        };
        this.userData = {
            active: true,
            usingChildren : false,
            project: "",
            contract: "",
            priorityRating: "",
            loginId: ""
        };
    }

}

interface QueryData { 
    active: boolean; 
    usingChildren: boolean;
    project?: string;
    contract?: string;
    priorityRating?: string;
    loginId?: string;
}
// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { GDepartments } from 'src/sm_client/app/common/dataservice/domain/gDepartments.model';
import { GDepartmentToAprovalRelationsDetailsDTO } from 'src/sm_client/app/common/dataservice/dto/gDepartmentToAprovalRelationsDetailsDTO.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type DmDepartmentToApprovalRelationDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class DmDepartmentToApprovalRelationDomain extends EventQueueService<DmDepartmentToApprovalRelationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GDepartments, DmDepartmentToApprovalRelationDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (GDepartments) [];
    recordEdited: boolean;
    currentSelectedRecord: GDepartments;
    originalGridData: (GDepartments) [];
    newRecord: boolean;
    queryData: DmDepartmentToApprovalRelationQuery; //Add properties, or create a separate type for queryData
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    originalRelationGridData: GDepartmentToAprovalRelationsDetailsDTO[];
    currentSelectedRelation: any;
    currentRelationGridResults: GDepartmentToAprovalRelationsDetailsDTO[];
    currentSelectedRelationIndex: number;
    relationGridSettings: any;
    originalRelationData: any[];

    constructor () {
        super();
        // Country code is bu Independent, if your module is not bu independent set false here;
        this.buIndependent = false;
        
        // Set your menu access param key here
        this.menuAccessKey = 'DMfrmDepartmentToApproval657';

        // Returns tab list of 3 tabs - Query, List, Form View - Check method info
        // In case your tabs are different add to the default list or prepare your own list.
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.dmdepartmenttoapprovalrelation", "APPROVAL_NOTIFICATION");
        this.clear();
    }

    onBusinessUnitUpdated(queryData: any) {
        this.businessUnit = queryData.businessUnit
    }

    shouldClear(queryData: any): boolean {
        return !this.isBuIndependent() && (!queryData || !this.businessUnit || this.businessUnit !== queryData.businessUnit);
    }

    clear () {
        this.clearQueryData();
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
        this.originalRelationGridData = [];
        this.currentSelectedRelation = {};
        this.currentRelationGridResults = [];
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

    setOriginalGridData(originalGridData: GDepartments[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: GDepartments[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GDepartments) {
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

    getNewRecord(queryData: any) {
        return {
            "whoModified": queryData.loginId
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
            deptNumber: null,
            usingChildren: false
        };
    }

    getOriginalRelationGridData() {
        return this.originalRelationGridData;
    }

    getCurrentRaltionGridResults() {
        return this.currentRelationGridResults;
    }

    getCurrentSelectedRelation() {
        return this.currentSelectedRelation;
    }

    getCurrentSelectedRelationIndex() {
        return this.currentSelectedRelationIndex;
    }

    setOriginalRelationGridData(originalRelationGridData: any[]) {
        this.originalRelationGridData = originalRelationGridData;
    }

    setCurrentRelationGridResults(currentRelationGridResults: GDepartmentToAprovalRelationsDetailsDTO[]) {
        this.currentRelationGridResults = currentRelationGridResults;
    }

    setCurrentSelectedRelation(currentSelectedRelation: GDepartmentToAprovalRelationsDetailsDTO) {
        this.currentSelectedRelation = currentSelectedRelation;
    }

    setCurrentRelationIndex(currentSelectedRelationIndex: number) {
        this.currentSelectedRelationIndex = currentSelectedRelationIndex;
    }

    getRelationGridSetting() {
        return this.relationGridSettings;
    }

    setRelationGridSetting(relationGridSettings) {
        this.relationGridSettings = relationGridSettings;
    }

}

type DmDepartmentToApprovalRelationQuery = {
    deptNumber?: string
    usingChildren?: boolean
};
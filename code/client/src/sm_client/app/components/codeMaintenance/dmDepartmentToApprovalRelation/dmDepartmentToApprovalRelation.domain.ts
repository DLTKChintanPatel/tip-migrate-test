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
    currentRecordIndex: number,
    currentGridResults: (GDepartments) array,
    recordEdited: boolean,
    currentSelectedRecord: GDepartments,
    originalGridData: (GDepartments) array,
    newRecord: boolean,
    queryData: DmDepartmentToApprovalRelationQuery; //Add properties, or create a separate type for queryData
    businessUnit: string,
    dataGrid: GridComponent,
    gridSettings: any,
    buIndependent: boolean,
    menuAccessKey: string,
    tabInfoList: TabInfoarray,
    viewOnly: boolean,
    originalRelationGridData: GDepartmentToAprovalRelationsDetailsDTOarray,
    currentSelectedRelation: any,
    currentRelationGridResults: GDepartmentToAprovalRelationsDetailsDTOarray,
    currentSelectedRelationIndex: number,
    relationGridSettings: any,
    originalRelationData: anyarray;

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
        this.originalGridData = array;
        this.currentGridResults = array;
        this.currentSelectedRecord = null;
        this.originalRelationGridData = array;
        this.currentSelectedRelation = {};
        this.currentRelationGridResults = array;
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

    setOriginalGridData(originalGridData: GDepartmentsarray) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: GDepartmentsarray) {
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

    setOriginalRelationGridData(originalRelationGridData: anyarray) {
        this.originalRelationGridData = originalRelationGridData;
    }

    setCurrentRelationGridResults(currentRelationGridResults: GDepartmentToAprovalRelationsDetailsDTOarray) {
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
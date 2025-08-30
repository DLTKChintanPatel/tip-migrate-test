// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { AmType } from 'src/sm_client/app/common/dataservice/domain/amType.model';
import { AmAuditToCrit } from 'src/sm_client/app/common/dataservice/domain/amAuditToCrit.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type AmAuditTypeToCommonRelationDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class AmAuditTypeToCommonRelationDomain extends EventQueueService<AmAuditTypeToCommonRelationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<AmType, AmAuditTypeToCommonRelationDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (AmType) [];
    recordEdited: boolean;
    currentSelectedRecord: AmType;
    originalGridData: (AmType) [];
    newRecord: boolean;
    queryData: { active: boolean; usingChildren: boolean; auditTypeCode: string; description: string;};
    userData: { active: boolean; usingChildren: boolean; auditTypeCode: string; description: string;};
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    auditTypeCritList: AmAuditToCrit[];

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'AMfrmAmAuditToCrit389';
        this.tabInfoList = this.getDefaultTabInfoList("app.amaudittypetocommonrelation", "COMMON_CRITERIA_RELATION");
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
            auditTypeCode: null,
            description: null
        };
        this.userData = {
            active: true,
            usingChildren: false,
            auditTypeCode: null,
            description: null
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
        this.auditTypeCritList = [];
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

    setOriginalGridData(originalGridData: AmType[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: AmType[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: AmType) {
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
            auditTypeCode: null,
            description: null,
        };
        this.userData = {
            active: true,
            usingChildren : false,
            auditTypeCode: null,
            description: null,
        };
    }

    getDefaultTabInfoList(baseUrl: string, formViewTitle?: string) {
        return [
            {
                "name":     CODE_MAINTENANCE_TABS.QUERY,
                "url":      baseUrl + ".amaudittypequery",
                "title":    "QUERY"
            },
            {
                "name":     CODE_MAINTENANCE_TABS.LIST,
                "url":      baseUrl + ".amaudittypelist",
                "title":    "AUDIT_TYPE"
            },
            {
                "name":     CODE_MAINTENANCE_TABS.FORM_VIEW,
                "url":      baseUrl + '.amaudittypetocommoncrit',
                "title":    formViewTitle ? formViewTitle : "FORM_VIEW"
            }
        ]
    }

}

'use strict';
import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { AmCriteria } from 'src/sm_client/app/common/dataservice/domain/amCriteria.model';
import * as lodash from 'lodash';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type AmSpecificCriteriaDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class AmSpecificCriteriaDomain extends EventQueueService<AmSpecificCriteriaDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<AmCriteria, AmSpecificCriteriaDomainEventTypes> {
    currentRecordIndex: number,
    currentGridResults: (AmCriteria) [],
    recordEdited: boolean,
    currentSelectedRecord: AmCriteria,
    record: AmCriteria,
    originalGridData: (AmCriteria) [],
    newRecord: boolean,
    queryData: AmSpecificCriteriaQueryData,
    userData: AmSpecificCriteriaQueryData,
    businessUnit: string,
    dataGrid: GridComponent,
    gridSettings: any,
    buIndependent: boolean,
    menuAccessKey: string,
    tabInfoList: TabInfo[],
    viewOnly: boolean,
    partNumberMRUValues: string[],
    supplierMRUValues: string[],
     siteCodeMRUValues: string[],
    siteCodeList: string[],
    memoText: string,
    memoTextEdited: boolean,
    processCodeMRUValues: string[];

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'AMfrmAmCriteria389';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.amspecificcriteria", "SPECIFIC_CRITERIA");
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
            active: true
        };
        this.userData = {
            active: true
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.record = {};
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

    setOriginalGridData(originalGridData: AmCriteria[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: AmCriteria[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: AmCriteria) {
        this.currentSelectedRecord = currentSelectedRecord;
        this.record = lodash.cloneDeep(this.currentSelectedRecord);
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

    getNewRecord(userData: any): AmCriteria {
        return {
            critCode:               '',
            critDesc:               '',
            skillLevel:             '',
            critCodeOrder:          null,
            passFailRequired:       'F',
            minScore:               null,
            maxScore:               null,
            weight:                 null,
            auditType:              '',
            location:               '',
            supplier:               '',
            siteCode:               '',
            partNumber:             '',
            businessUnit:           userData.businessUnit,
            instMtsn:               0,
            attachmentGrp:          0,
            attachmentGrpTemplate:  0,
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
            active: true
        };
        this.userData = {
            active: true
        };
    }

}

interface AmSpecificCriteriaQueryData {
    active?: boolean; 
    usingChildren?: boolean;
    critCode?: string;
    partNumber?: string;
    supplierNumber?: string;
    siteCode?: string;
    locationCode?: string;
    auditType?: string;
    orderBy?: string;
    processCode?: string;
}

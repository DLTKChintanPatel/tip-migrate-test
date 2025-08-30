// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';

import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { CaHumanFactorCategory } from 'src/sm_client/app/common/dataservice/domain/caHumanFactorCategory.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type CaHumanFactoryCategoryDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class CaHumanFactoryCategoryDomain extends EventQueueService<CaHumanFactoryCategoryDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<CaHumanFactorCategory, CaHumanFactoryCategoryDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (CaHumanFactorCategory) [];
    recordEdited: boolean;
    currentSelectedRecord: CaHumanFactorCategory;
    originalGridData: (CaHumanFactorCategory) [];
    newRecord: boolean;
    queryData: CaHumanFactoryCategoryQuery;
    userData: CaHumanFactoryCategoryQuery; 
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    createNewDisable: boolean;
    deleteDisable: boolean;
    saveDataDisable: boolean;

    constructor () {
        super();
        this.buIndependent = false;
       
        this.menuAccessKey = 'CAfrmCaHumanFactorCategory168';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.cahumanfactorycategory", "HUMAN_FACTORY_CATEGORY");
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
            humanFactorCategory: "",
            humanFactorCategoryDesc: "",
        };
        this.userData = {
            active: true,
            humanFactorCategory: "",
            humanFactorCategoryDesc: "",
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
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

    setOriginalGridData(originalGridData: CaHumanFactorCategory[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: CaHumanFactorCategory[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: CaHumanFactorCategory) {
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
            humanFactorCategory: "",
            humanFactorCategoryDesc: "",
        };
        this.userData = {
            active: true,
            humanFactorCategory: "",
            humanFactorCategoryDesc: "",
        };
    }

}

type CaHumanFactoryCategoryQuery = {
    humanFactorCategory: string;
    humanFactorCategoryDesc: string;
    active: boolean;
    usingChildren?: boolean;
}

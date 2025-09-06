'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import { DmCategory } from 'src/sm_client/app/common/dataservice/domain/DmCategory.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DmCatToAprovals } from 'src/sm_client/app/common/dataservice/domain/dmCatToAprovals.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type DmCategoryDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class DmCategoryDomain extends EventQueueService<DmCategoryDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<DmCategory, DmCategoryDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (DmCategory) [];
    recordEdited: boolean;
    currentSelectedRecord: DmCategory;
    originalGridData: (DmCategory) [];
    newRecord: boolean;
    queryData: { active: boolean, usingChildren: boolean, dmCategory: string, dmCategoryDesc: string}; //Add properties, or create a separate type for queryData
    userData: { active: boolean, usingChildren: boolean, dmCategory: string, dmCategoryDesc: string};
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    dmCatToAprovalsList: DmCatToAprovals[];
    relationDataEdited: boolean;

    constructor () {
        super();
        this.buIndependent = false;
        
        this.menuAccessKey = 'DMfrmDmCategoryCode649';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.dmcategory", "DM_CATEGORY");
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.clearQueryData();
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
        this.dmCatToAprovalsList = [];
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

    setOriginalGridData(originalGridData: DmCategory[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: DmCategory[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: DmCategory) {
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
            "dmCategory":        '',
            "dmCategoryDesc":    '',
            "businessUnit":      userData.businessUnit,
            "appliesToDmViewer": 'F',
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
            usingChildren: false,
            dmCategory: '',
            dmCategoryDesc: '',
        };
        this.userData = {
            active: true,
            usingChildren: false,
            dmCategory: '',
            dmCategoryDesc: '',
        };
    }
}

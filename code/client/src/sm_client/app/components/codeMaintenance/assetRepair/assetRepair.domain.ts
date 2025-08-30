// LINT_TAG CB82102079875BEBCE214EB81ED178D085BEFD34FE306F0D746746E8F499C04B
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import {EventQueueService} from '../../../appEvent/event.queue.service';
import { GtRepair } from 'src/sm_client/app/common/dataservice/domain/gtRepair.model';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type AssetRepairDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})

//const AP = new WeakMap();
export class AssetRepairDomain extends EventQueueService<AssetRepairDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GtRepair, AssetRepairDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (GtRepair) [];
    recordEdited: boolean;
    currentSelectedRecord: GtRepair;
    originalGridData: (GtRepair) [];
    newRecord: boolean;
    queryData: { active: boolean; toolNum: string; workOrder: string; repairStartDate: string; repairHrs: string; repairEndDate: string; repairCost: number; repairCode: string; loginid: string; repairedBy: string; ncsn: number; categoryCode: string; purchaseOrder: string; replaceByToolNum: string; ncRequired: boolean; replaceAction: boolean};
    userData: { active: boolean; toolNum: string; workOrder: string; repairStartDate: string; repairHrs: string; repairEndDate: string; repairCost: number; repairCode: string; loginid: string; repairedBy: string; ncsn: number; categoryCode: string; purchaseOrder: string; replaceByToolNum: string; ncRequired: boolean; replaceAction: boolean};
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    gtSetup: any;
    
    recordToSave: any;
    repairCodeListFormatted?: (objType)[];
    repairCodeList: any;
    active: boolean;

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'GTfrmGtRepair233';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.assetrepair", "ASSET_REPAIR");
        this.clear();

    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear () {
        this.queryData = {
            active: true,
            toolNum: null,
            workOrder: null,
            repairStartDate: null,
            repairHrs: null,
            repairEndDate: null,
            repairCost: null,
            repairCode: null,
            loginid: null,
            repairedBy: null,
            ncsn: null,
            categoryCode: null,
            purchaseOrder: null,
            replaceByToolNum: null,
            ncRequired: null,
            replaceAction: null
        };
        this.userData = {
            active: true,
            toolNum: null,
            workOrder: null,
            repairStartDate: null,
            repairHrs: null,
            repairEndDate: null,
            repairCost: null,
            repairCode: null,
            loginid: null,
            repairedBy: null,
            ncsn: null,
            categoryCode: null,
            purchaseOrder: null,
            replaceByToolNum: null,
            ncRequired: null,
            replaceAction: null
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

    setOriginalGridData(originalGridData: GtRepair[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: GtRepair[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GtRepair) {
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

    clearQueryData(){
        this.queryData = {
            active: true,
            toolNum: null,
            workOrder: null,
            repairStartDate: null,
            repairHrs: null,
            repairEndDate: null,
            repairCost: null,
            repairCode: null,
            loginid: null,
            repairedBy: null,
            ncsn: null,
            categoryCode: null,
            purchaseOrder: null,
            replaceByToolNum: null,
            ncRequired: null,
            replaceAction: null
        };
        this.userData = {
            active: true,
            toolNum: null,
            workOrder: null,
            repairStartDate: null,
            repairHrs: null,
            repairEndDate: null,
            repairCost: null,
            repairCode: null,
            loginid: null,
            repairedBy: null,
            ncsn: null,
            categoryCode: null,
            purchaseOrder: null,
            replaceByToolNum: null,
            ncRequired: null,
            replaceAction: null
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
    
    createRecord() {
        this.recordEdited = true;
        this.newRecord = true;
    }

    saveCancel() {
        this.recordEdited = false;
        this.newRecord = false;
    }
}

// Used for repairCodeListFormatted
type objType = {
    id?: string;
    name?: string;
};

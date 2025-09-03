import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { GWarehouse } from "src/sm_client/app/common/dataservice/domain/gWarehouse.model";
import { WarehouseItemRelationDTO } from "src/sm_client/app/common/dataservice/dto/warehouseItemRelationDTO.model";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { DomainInterface } from "../../../interfaces/domain.interface";

export type WarehouseDomainEventTypes = "RECORD_CHANGED" | "RECORD_DELETED" | "RECORD_CREATED" | "RECORD_SAVED" | "CANCEL_CHANGES";

const AP = new WeakMap();

@Injectable({
    providedIn: 'root'
})

export class WarehouseDomain extends EventQueueService<WarehouseDomainEventTypes, any> implements DomainInterface{
    businessUnit: string;
    customTabSettings: CustomTabInfoListSettings;
    tabInfoList: TabInfo[];
    readOnly: boolean;
    viewOnly: boolean;
    recordEdited: boolean;
    saveDataDisable: boolean;
    includeChild: boolean;
    active: boolean;
    queryData: QueryDataType;
    userData: QueryDataType;
    originalGridData: GWarehouse[];
    currentWarehouseGridResults: GWarehouse[];
    currentRecordIndex: number;
    warehousePartNumberData: WarehouseItemRelationDTO[];
    unchangedWarehouseData: WarehouseItemRelationDTO[];
    currentSelectedPartRelation: {};
    currentWarehouseRelationGridResults: any[];
    currentPartRelationRecordIndex: number;
    firstLoad: boolean;
    partNumberFilter: string;
    newRecord: any;
    currentSelectedRecord: GWarehouse;
    dataGrid: GridComponent;
    gridSettings: any;
    defaultItemType: string;
    partNumberChanged: boolean;

    constructor() {
        super();
        this.clear();
        this.customTabSettings = this.getTabSettings();
        this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList('app.codemaintenance.warehouse', this.customTabSettings);
    }

    getTabSettings() {
        return [
            {
                title: 'QUERY';
                url: 'query';
                name: 'query'
            },
            {
                title: 'LIST';
                url: 'list';
                name: 'list'
            },
            {
                title: 'PART_NUMBER_RELATION';
                url: 'partnumber';
                name: 'partnumber'
            },
            {
                title: 'WAREHOUSE';
                url: 'formview';
                name: 'formview'
            }]
    }

    isRecordEdited() { 
        return this.recordEdited;
    }

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentWarehouseGridResults() {
        return this.currentWarehouseGridResults;
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecord;
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }

    setCurrentGridResults(gridResults: GWarehouse[]) {
        this.currentWarehouseGridResults = gridResults;
    }

    setCurrentSelectedRecord(record: GWarehouse) {
        this.currentSelectedRecord = record || {};
    }

    setCurrentRecordIndex(index: number) {
        this.currentRecordIndex = index;
    }

    setGridSetting(gridSettings) {
        this.gridSettings = gridSettings;
    }

    getGridSetting() { 
        return this.gridSettings;
    }

    getCurrentGridResults() { 
        return this.currentWarehouseGridResults;
    }

    setOriginalGridData(gridData) {
        this.originalGridData = gridData;
    }

    getTabInfoList() {
        return this.tabInfoList;
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    clear () {  
        AP.set(this, {});
        this.active = true;
        this.includeChild = false;
        this.queryData = { active: true, usingChildren: false };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentSelectedRecord = {};
        this.currentWarehouseGridResults = [];
        this.currentRecordIndex = 0;
        this.warehousePartNumberData = [];
        this.unchangedWarehouseData = [];
        this.currentSelectedPartRelation = {};
        this.currentWarehouseRelationGridResults = [];
        this.currentPartRelationRecordIndex = 0;
        this.firstLoad = false;
        this.partNumberFilter = "";
    }
}

type QueryDataType = {
    [key: string]: any;
}
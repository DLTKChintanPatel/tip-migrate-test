import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { TabInfo } from "../genericCodeMaintenance/genericCodeMaintenance.types";
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from "../genericCodeMaintenance/genericCodeMaintenance.utils";

export type WarehouseDomainEventTypes = "";

const AP = new WeakMap();

@Injectable({
    providedIn: 'root',
})

export class WarehouseDomain extends EventQueueService<WarehouseDomainEventTypes, any> implements DomainInterface{
    businessUnit: string;
    customTabSettings: CustomTabInfoListSettings;
    tabInfoList: TabInfo[];
    
    constructor() {
        super();
        this.clear();
        this.customTabSettings = this.getTabSettings();
        this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList('app.codemaintenance.warehouse', this.customTabSettings);
    }

    getTabSettings() {
        return [
            {
                name:'QUERY',
                url:'query',
                title:'query',
            },
        ]
    }

    getTabInfoList() {
        return this.tabInfoList;
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {  
        // AP.set(this, {});
        // this.active = true;
        // this.includeChild = false;
        // this.queryData = {};
        // this.recordEdited = false;
        // this.newRecord = false;
        // this.saveDataDisable = true;
        // this.originalGridData = [];
        // this.currentSelectedRecord = {};
        // this.currentWarehouseGridResults = [];
        // this.currentRecordIndex = 0;
        // this.warehousePartNumberData = [];
        // this.unchangedWarehouseData = [];
        // this.currentSelectedPartRelation = {};
        // this.currentWarehouseRelationGridResults = [];
        // this.currentPartRelationRecordIndex = 0;
        // this.firstLoad = false;
        // this.partNumberFilter = "";
    }
}
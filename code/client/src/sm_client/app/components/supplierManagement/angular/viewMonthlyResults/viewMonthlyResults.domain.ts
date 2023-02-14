import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { DomainEventTypes, TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";

export type ViewMonthlyResultsDomainEventTypes = DomainEventTypes | 'SELECTED_SUPPLIER_CHANGED';

const AP = new WeakMap();

@Injectable({
    providedIn: 'root',
})

export class ViewMonthlyResultsDomain extends EventQueueService<ViewMonthlyResultsDomainEventTypes, any> implements DomainInterface{
    businessUnit: string;
    tabInfoList: TabInfo[];
    readOnly: boolean;
    recordEdited: boolean;
    
    constructor() {
        super();
        this.clear();
        this.tabInfoList = this.getTabSettings();
    }

    getTabSettings() {
        return [
            {
                name:   "vmrQueryBuild",
                url:    "app.suppliermanagement.angularviewmonthlyresults.angularvmrquerybuild",
                title:  "QUERY"
            },
            {
                name:   "supplierGridView",
                url:    "app.suppliermanagement.angularviewmonthlyresults.angularsuppliergridview",
                title:  "SUPPLIER_LIST"
            },
            {
                name:   "bySupplier",
                url:    "app.suppliermanagement.angularviewmonthlyresults.angularbysupplier",
                title:  "BY_SUPPLIER"
            },
            {
                name:   "byPartNumber",
                url:    "app.suppliermanagement.angularviewmonthlyresults.angularbypartnumber",
                title:  "BY_PART_NUMBER"
            },
            {
                name:   "byCommodityCode",
                url:    "app.suppliermanagement.angularviewmonthlyresults.angularbycommoditycode",
                title:  "BY_COMMODITY_CODE"
            }
         ];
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

    }
}
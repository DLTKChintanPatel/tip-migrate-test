import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { TabInfo } from "../genericCodeMaintenance/genericCodeMaintenance.types";
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from "../genericCodeMaintenance/genericCodeMaintenance.utils";

export type TempEmptyParentDomainEventTypes = "";

const AP = new WeakMap();

@Injectable({
    providedIn: 'root',
})

export class TempEmptyParentDomain extends EventQueueService<TempEmptyParentDomainEventTypes, any> implements DomainInterface{
    businessUnit: string;
    customTabSettings: CustomTabInfoListSettings;
    tabInfoList: TabInfo[];
    
    constructor() {
        super();
        this.clear();
        this.customTabSettings = this.getTabSettings();
        
        /** First argument in getCustomTabInfoList is the state name from *.state file */
        this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList('app.codemaintenance.tempEmptyParent', this.customTabSettings);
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

    }
}
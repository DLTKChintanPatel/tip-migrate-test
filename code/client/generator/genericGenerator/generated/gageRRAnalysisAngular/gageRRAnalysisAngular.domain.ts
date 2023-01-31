import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";

export type GageRRAnalysisAngularDomainEventTypes = "";

const AP = new WeakMap();

@Injectable({
    providedIn: 'root',
})

export class GageRRAnalysisAngularDomain extends EventQueueService<GageRRAnalysisAngularDomainEventTypes, any> implements DomainInterface{
    businessUnit: string;
    customTabSettings: CustomTabInfoListSettings;
    tabInfoList: TabInfo[];
    readOnly: boolean;
    recordEdited: boolean;
    
    constructor() {
        super();
        this.clear();
        this.customTabSettings = this.getTabSettings();
        /** First argument in getCustomTabInfoList is the state name from *.state file */
        this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList('app.codemaintenance.gagerranalysisangular', this.customTabSettings);
    }

    getTabSettings() {
        return [
            {
                title:'QUERY',
                url:'query',
                name:'query',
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
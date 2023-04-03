import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";

export type SfeDashboardDomainEventTypes = "";

const AP = new WeakMap();

@Injectable({
    providedIn: 'root',
})

export class SfeDashboardDomain extends EventQueueService<SfeDashboardDomainEventTypes, any> implements DomainInterface{
    businessUnit: string;
    customTabSettings: CustomTabInfoListSettings;
    tabInfoList: TabInfo[];
    readOnly: boolean;
    recordEdited: boolean;

    allowDashboardConfig: boolean;
    operatorData: any;
    
    constructor() {
        super();
        this.clear();
        this.customTabSettings = this.getTabSettings();
        /** First argument in getCustomTabInfoList is the state name from *.state file */
        this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList('app.codemaintenance.sfedashboard', this.customTabSettings);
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

    setOperatorRecord ( operatorRecord ) {
        this.operatorData.operatorRecord = operatorRecord;
    }

    getOperatorRecord () {
        return this.operatorData.operatorRecord;
    }

    setOperatorData ( result ) {
        this.operatorData = result;
    }

    getOperatorData () {
        return this.operatorData;
    }

}
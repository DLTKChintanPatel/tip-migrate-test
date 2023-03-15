import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { AgentInfoDTO } from "../../common/dataservice/dto/agentInfoDTO.model";


@Injectable({
    providedIn: 'root'
})
export class ConfigurationInterfaceDomain extends EventQueueService<any,any> implements DomainInterface {

    active: boolean;
    queryData: any;
    securityGroupList: any;
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    originalGridData: any[];
    originalGridDataFromInterface: any;
    currentSelectedAgent: any;
    currentSelectedRecord: any;
    currentScreenName: string;
    runOnceEnabled: boolean;
    hostOrganizationMapOpen: boolean;
    disableAgent: boolean;
    saveCloseDisabled: boolean;
    screenIsViewOnly: boolean;


    constructor() {
        super();
        this.clear();
    }


    onBusinessUnitUpdated(userData: any) {
        
    }
    shouldClear(userData: any): boolean {
       return false;
    }

    clear() {
        this.active = true;
        this.queryData = {};
        this.securityGroupList = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.originalGridDataFromInterface = {};
        this.currentSelectedAgent = {};
        this.currentSelectedRecord = {};
        this.currentScreenName = '';
        this.runOnceEnabled = false;
        this.hostOrganizationMapOpen = false;
        this.disableAgent = false;
    }
} 
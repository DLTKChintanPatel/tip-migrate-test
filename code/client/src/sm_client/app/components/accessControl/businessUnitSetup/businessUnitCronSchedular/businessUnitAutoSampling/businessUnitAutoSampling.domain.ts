import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { AgentInfoDTO } from "src/sm_client/app/common/dataservice/dto/agentInfoDTO.model";


type BusinessUnitAutoSamplingEvent = "UPDATE_LANG" | "RECORD_CHANGED" | "INITIALIZE_AUTO_SAMPLING_CRON" | 
                                      "CANCEL_AUTO_SAMPLING_CHANGES" | "SAVE_AUTO_SAMPLING_CHANGES";
@Injectable({
   providedIn: 'root'
})
export class BusinessUnitAutoSamplingDomain extends EventQueueService<BusinessUnitAutoSamplingEvent,any> implements DomainInterface {


    active: boolean;
    queryData: any;
    securityGroupList: any;
    recordEdited: boolean;;
    newRecord: boolean;;
    saveDataDisable: boolean;
    agentData: AgentInfoDTO;
    originalGridDataFromInterface: any;
    currentSelectedAgent: any;
    currentSelectedRecord: any;
    currentScreenName: string;
    runOnceEnabled: boolean;
    hostOrganizationMapOpen: boolean;

    constructor() {
        super();
        this.clear();
    }
    
    onBusinessUnitUpdated(userData: any) {}

    shouldClear(userData: any): boolean {
        return false;
    }


    clear(): void {
        this.active = true;
        this.queryData = {};
        this.securityGroupList = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.agentData = {};
        this.originalGridDataFromInterface = {};
        this.currentSelectedAgent = {};
        this.currentSelectedRecord = {};
        this.currentScreenName = '';
        this.runOnceEnabled = false;
        this.hostOrganizationMapOpen = false;
    }

}
import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { AgentInfoDTO } from "../../common/dataservice/dto/agentInfoDTO.model";
import { InterfaceProfileToBuDTO } from "../../common/dataservice/dto/interfaceProfileToBuDTO.model";


@Injectable({
    providedIn: 'root'
})
export class ConfigurationInterfaceDomain extends EventQueueService<any,any> implements DomainInterface {

    active: boolean;
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    originalGridData: ExtAgentInfoDTO[];
    originalGridDataFromInterface: InterfaceProfileToBuDTO;
    currentSelectedAgent: ExtAgentInfoDTO;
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


export interface ExtAgentInfoDTO extends AgentInfoDTO {
    agentStatusValue?: string
}
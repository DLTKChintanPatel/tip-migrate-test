import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { AgentInfoDTO } from "src/sm_client/app/common/dataservice/dto/agentInfoDTO.model";
import { InterfaceProfileToBuDTO } from "src/sm_client/app/common/dataservice/dto/interfaceProfileToBuDTO.model";
import { DomainInterface } from "../../interfaces/domain.interface";

type ConfigurationEventType = "SAVE_CONFIGURATION_INTERFACE_CHANGES" | "RUN_ONCE_CONFIGURATION_INTERFACE" |
"CANCEL_CONFIGURATION_INTERFACE_CHANGES" | "AGENT_STATUS_CHANGED";
@Injectable({
    providedIn: 'root'
})
export class ConfigurationInterfaceDomain extends EventQueueService<ConfigurationEventType,any> implements DomainInterface {

    active: boolean,
    recordEdited: boolean,
    newRecord: boolean,
    saveDataDisable: boolean,
    originalGridData: ExtAgentInfoDTO[],
    originalGridDataFromInterface: InterfaceProfileToBuDTO,
    currentSelectedAgent: ExtAgentInfoDTO,
    currentSelectedRecord: any,
    currentScreenName: string,
    runOnceEnabled: boolean,
    hostOrganizationMapOpen: boolean,
    disableAgent: boolean,
    saveCloseDisabled: boolean,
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
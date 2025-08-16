import { Injectable } from "@angular/core";
import { EventQueueService } from "../../../../../appEvent/event.queue.service";
import { AgentInfoDTO } from "../../../../../common/dataservice/dto/agentInfoDTO.model";

type EventType = "INITIALIZE_ESCALATION_CRON";

@Injectable({
   providedIn: 'root'
})
export class BusinessUnitEmailIntegrationDomain extends EventQueueService<EventType,any> implements DomainInterface {

    agentData: AgentInfoDTO;
    accessType: string;

    constructor() {
        super();
    }
    
    onBusinessUnitUpdated(userData: any) {}

    shouldClear(userData: any): boolean {
        return false;
    }


    clear(): void {
    
    }

}
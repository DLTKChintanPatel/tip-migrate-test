import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { AgentInfoDTO } from "src/sm_client/app/common/dataservice/dto/agentInfoDTO.model";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

type EventType = "INITIALIZE_ESCALATION_CRON";

@Injectable({
   providedIn: 'root'
})
export class BusinessUnitEmailIntegrationDomain extends EventQueueService<EventType,any> implements DomainInterface {

    agentData: AgentInfoDTO,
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
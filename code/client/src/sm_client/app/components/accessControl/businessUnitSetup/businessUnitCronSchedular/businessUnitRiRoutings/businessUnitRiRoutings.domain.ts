import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { AgentInfoDTO } from "src/sm_client/app/common/dataservice/dto/agentInfoDTO.model";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

type EventType = "INITIALIZE_RI_ROUTINGS_CRON" | "SAVE_RI_ROUTINGS_CHANGES" | "CANCEL_RI_ROUTINGS_CHANGES";

@Injectable({
   providedIn: 'root'
})
export class BusinessUnitRiRoutingsDomain extends EventQueueService<EventType,any> implements DomainInterface {

    recordEdited: boolean;;
    agentData: AgentInfoDTO;
    
    constructor() {
        super();
        this.clear();
    }
    
    onBusinessUnitUpdated(userData: any) {}

    shouldClear(userData: any): boolean {
        return false;
    }

    clear(): void {
       
        this.recordEdited = false;
        this.agentData = {};
    
    }

}
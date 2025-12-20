import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { AgentInfoDTO } from "src/sm_client/app/common/dataservice/dto/agentInfoDTO.model";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

type EventType = "INITIALIZE_LABOR_DATA_SYNC_CRON" | "SAVE_LABOR_DATA_SYNC_CHANGES" | "CANCEL_LABOR_DATA_SYNC_CHANGES";
@Injectable({
   providedIn: 'root'
})
export class BusinessUnitLaborDataSyncDomain extends EventQueueService<EventType,any> implements DomainInterface {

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
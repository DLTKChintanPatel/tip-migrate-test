import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { AgentInfoDTO } from "src/sm_client/app/common/dataservice/dto/agentInfoDTO.model";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

type BusinessUnitDpmResultsEvent =  "INITIALIZE_DPM_RESULTS_CRON" | 
                                      "SAVE_DPM_RESULTS_CHANGES" | "CANCEL_DPM_RESULTS_CHANGES";
@Injectable({
   providedIn: 'root'
})
export class BusinessUnitDpmResultsDomain extends EventQueueService<BusinessUnitDpmResultsEvent,any> implements DomainInterface {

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
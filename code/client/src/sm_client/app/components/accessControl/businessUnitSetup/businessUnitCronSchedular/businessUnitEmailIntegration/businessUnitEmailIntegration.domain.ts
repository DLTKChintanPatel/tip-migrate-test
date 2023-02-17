import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { AgentInfoDTO } from "src/sm_client/app/common/dataservice/dto/agentInfoDTO.model";


@Injectable({
   providedIn: 'root'
})
export class BusinessUnitEmailIntegrationDomain extends EventQueueService<any,any> implements DomainInterface {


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
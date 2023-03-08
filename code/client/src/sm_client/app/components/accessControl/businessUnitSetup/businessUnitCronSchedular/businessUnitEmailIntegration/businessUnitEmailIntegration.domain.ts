import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";


@Injectable({
   providedIn: 'root'
})
export class BusinessUnitEmailIntegrationDomain extends EventQueueService<any,any> implements DomainInterface {

    agentData: any;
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
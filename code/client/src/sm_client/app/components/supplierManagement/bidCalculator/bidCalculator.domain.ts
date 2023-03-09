import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";

export type BidCalculatorDomainEventTypes = //DomainEventTypes;
    'LANGUAGE_READY' |
    'UPDATE_LANG';

@Injectable({
    providedIn: 'root',
})
export class BidCalculatorDomain
extends EventQueueService<BidCalculatorDomainEventTypes, any>
implements DomainInterface{
    businessUnit: any;
    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }
    shouldClear(userData: any): boolean {
        return false;
    }
    clear() {}
}
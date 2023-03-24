import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { DomainEventTypes } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";

export type BidCalculatorDomainEventTypes = DomainEventTypes | 'LANGUAGE_READY' | 'UPDATE_LANG';

@Injectable({
    providedIn: 'root',
})
export class BidCalculatorDomain extends EventQueueService<BidCalculatorDomainEventTypes, any> implements DomainInterface{
    buIndependent: boolean;
    businessUnit: string;

    constructor () {
        super();
        this.buIndependent = false; //* BidCalculatorRequestDTO has businessUnit
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }
    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }
    clear() {}

    isBuIndependent() {
        return this.buIndependent;
    }
}
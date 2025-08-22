import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { DomainEventTypes } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { DomainInterface } from "../../../interfaces/domain.interface";

export type BidCalculatorDomainEventTypes = DomainEventTypes | 'LANGUAGE_READY' | 'UPDATE_LANG';

@Injectable({
    providedIn: 'root',
})
export class BidCalculatorDomain extends EventQueueService<BidCalculatorDomainEventTypes, any> implements DomainInterface{
    businessUnit: string;
    readOnly: boolean;
    recordEdited: boolean;

    constructor () {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }
    shouldClear(userData: any): boolean {
        return (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }
    clear() {}
}
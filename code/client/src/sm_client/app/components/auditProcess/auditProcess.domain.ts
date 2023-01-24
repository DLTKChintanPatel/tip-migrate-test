import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";

export type AuditProcessDomainEventType = "RECORD_CHANGED" | "RECORD_SAVE";


@Injectable({
    providedIn: 'root'
})
export class AuditProcessDomain extends EventQueueService<AuditProcessDomainEventType, any> implements DomainInterface {
    businessUnit: string;
    isBuIndependent: boolean;

    constructor() {
        super();
    }
    
    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear() {
        
    }
}
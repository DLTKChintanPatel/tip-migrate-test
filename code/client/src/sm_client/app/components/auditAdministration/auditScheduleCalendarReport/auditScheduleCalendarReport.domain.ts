import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { DomainInterface } from "../../../interfaces/domain.interface";

export type AuditScheduleCalendarReportDomainEventTypes = "";

const AP = new WeakMap();

@Injectable({
    providedIn: 'root',
})

export class AuditScheduleCalendarReportDomain extends EventQueueService<AuditScheduleCalendarReportDomainEventTypes, any> implements DomainInterface{
    businessUnit: string,
    supplierRestrictionObj: any;
    
    constructor() {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {  

    }
}
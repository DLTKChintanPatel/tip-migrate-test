import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { DomainInterface } from "../../../interfaces/domain.interface";

export type AuditScheduleReportDomainEventTypes = "";

@Injectable({
    providedIn: 'root',
})

export class AuditScheduleReportDomain extends EventQueueService<AuditScheduleReportDomainEventTypes, any> implements DomainInterface{
    businessUnit: string;
    viewOnly: boolean;
    supplierRestrictionObj: SupplierRestrictionType;
    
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

    clear () {  }
}

type SupplierRestrictionType = {
    supplierRestricted?: boolean;
}
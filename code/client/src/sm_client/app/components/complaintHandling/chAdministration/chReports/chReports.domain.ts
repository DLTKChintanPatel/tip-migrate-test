'use strict'
import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';


type ChReportsDomainEventTypes = '';

@Injectable({
    providedIn: 'root'
})

export class ChReportsDomain  extends EventQueueService<ChReportsDomainEventTypes, any> implements DomainInterface  {
    
    businessUnit: string;
    activeCaTypes: any[];
    allCaTypes: any[];
    reportType: string;
    chNumber: string;
    downloadReportScope: any;

    constructor() {
        super();
        this.clear();
    }

    clear() {
        this.chNumber = "";
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !userData || !this.businessUnit || this.businessUnit !== userData.businessUnit;
    }
}
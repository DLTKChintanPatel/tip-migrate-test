'use strict'
import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

type ChReportsDomainEventTypes = '';

@Injectable({
    providedIn: 'root'
})

export class ChReportsDomain   implements DomainInterface  {
    
    businessUnit: string,
    chNumber: string;

    constructor() {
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
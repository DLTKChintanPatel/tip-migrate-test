'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from '../../../../../appEvent/event.queue.service';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";


export type DayOfWeekTypes = '';

@Injectable({
    providedIn: 'root',
})

export class DayOfWeekDomain extends EventQueueService<DayOfWeekTypes, any> implements DomainInterface{
    businessUnit: string;
    screenReadOnly: boolean;
    constructor(){
        super();
        this.clear();
    }

    clear () {}
    
    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }
}
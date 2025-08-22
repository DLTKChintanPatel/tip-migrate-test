// LINT_TAG 35F562A85F536F973BE4A3C23485C5BDD515131A62F505B378CB35432E1D3095
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Injectable } from '@angular/core';
import { EventQueueService } from '../../../../../appEvent/event.queue.service';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";
// import Enums from 'src/sm_client/app/components/common/enums-angular';

const AP = new WeakMap();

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

    clear () {
        AP.set( this, {} );
    }
    
    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }
}
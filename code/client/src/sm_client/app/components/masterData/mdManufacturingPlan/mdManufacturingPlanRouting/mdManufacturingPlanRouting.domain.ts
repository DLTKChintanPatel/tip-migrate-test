'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from '../../../../appEvent/event.queue.service';
import { RecordLock } from 'src/sm_client/app/interfaces/RecordLock.interface';
import { MODULE_NAME } from '../../../common/enums-angular';
import { ManufacturingPlanDTO } from 'src/sm_client/app/common/dataservice/dto/manufacturingPlanDTO.model';
export type MdManufacturingPlanRoutingDomainEventType = 'SET_SCREEN_VIEW_ONLY' | 
    'REFRESH_RECORD' | 
    'RECORD_REFRESHED';

@Injectable({
    providedIn: 'root',
})
export class MdManufacturingPlanRoutingDomain extends EventQueueService<MdManufacturingPlanRoutingDomainEventType, any> implements RecordLock{
    lockedSn: number;
    recordLockStatusMessage: string;
    lockedByOther: boolean;
    topicSubscribers: any[] = [];
    readonly recordLockModuleCode: string = MODULE_NAME.RO;
    usingChildren: boolean;
    latestManufacturingPlan: ManufacturingPlanDTO;
    constructor () {
        super();
        this.lockedSn = 0;
        this.usingChildren = false;
    }
    
    setScreenReadOnly(): void {
        this.dispatchEvent('SET_SCREEN_VIEW_ONLY');
    }
    resetEditFlags(): void {
        
    }
    refreshSelectedRecord(): void {
        this.dispatchEvent('REFRESH_RECORD');
    }
}
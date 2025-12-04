'use strict';

import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { SupplierRestrictionObj } from "src/sm_client/app/types/tipBasicTypes";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

type TcmTransactionOutDomainEventType ="";

@Injectable({
    providedIn: 'root'
})

export class TcmTransactionOutDomain extends EventQueueService<TcmTransactionOutDomainEventType, any> implements DomainInterface {
    userData: any;
    supplierRestrictionObj: SupplierRestrictionObj;
    supplierRestricted: boolean;

    constructor() {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.setUserData(userData);
    }

    setUserData(userData: any) {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit != userData.businessUnit);
    }

    clear() {
        
    }

}
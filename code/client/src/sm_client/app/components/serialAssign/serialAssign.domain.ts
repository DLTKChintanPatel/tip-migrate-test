import { Injectable } from '@angular/core';
import { EventQueueService } from '../../appEvent/event.queue.service';
import { DomainInterface } from "../../interfaces/domain.interface";
export type SerialAssignDomainType = "UPDATE_LANG";
@Injectable({
    providedIn: 'root',
})
export class SerialAssignDomain extends EventQueueService<SerialAssignDomainType, any> implements DomainInterface{
    userData: any;
    constructor () {
        super();
        this.clear();
    }

    clear () {
    }

    onBusinessUnitUpdated(userData: any) {
        this.setUserData(userData);
    }

    setUserData(userData: any) {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }
}    
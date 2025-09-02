import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { CleanUpEvents } from "../baseComponent.controller";
import { DomainInterface } from "../../interfaces/domain.interface";

export type TransferDomainEvents = "UPDATE_LANG" | CleanUpEvents;

@Injectable({
    providedIn: "root"
})
export class TransferDomain extends EventQueueService<TransferDomainEvents, any> implements DomainInterface{
    userData: any;
   
    constructor () {
        super();
        this.userData = {};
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

    clear () {
    }
}

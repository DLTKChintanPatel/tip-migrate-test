import { Injectable } from "@angular/core";
import { DomainInterface } from "../../../interfaces/domain.interface";

@Injectable({
    providedIn: 'root',
})

export class PopupCodeSetupDomain implements DomainInterface {
    
    constructor() {
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        
    }

    shouldClear(userData: any) {
        return false;
    }

    clear () {  

    }
}
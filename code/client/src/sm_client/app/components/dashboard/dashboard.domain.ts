// LINT_TAG 45E0522481E5C0549F5967AE763A4B771E57DF7DAB125828D0E8FF8EEF05D423

import { Injectable } from '@angular/core';
import { EventQueueService } from '../../appEvent/event.queue.service';
import { DomainInterface } from "../../interfaces/domain.interface";

export type DashboardtDomainEventType = "RECORD_CHANGED" 
    | "LANGUAGE_READY" 
    | "UPDATE_LANG"
    | "USER_DATA_CHANGED_DUE_TO_BU_CHANGE";

const DASH = new WeakMap();
@Injectable({
    providedIn: 'root'
})
export class DashboardDomain extends EventQueueService<DashboardtDomainEventType, any> implements DomainInterface {
    clicked: boolean;
    allowDashboardConfig: boolean;
    supervisedLoginIdList: string[];
    userData: any;

    constructor() {
        super();
        DASH.set(this, {});
        //this.searchDetails ={};
        console.log("Domain");
        // this.clicked = false;
        // this.allowDashboardConfig = false;
        // this.supervisedLoginIdList = [];
        this.clear();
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

    clear() {
        this.clicked = false;
        this.allowDashboardConfig = false;
        this.supervisedLoginIdList = [];
    }

    setCleanStorage(){
        console.log("Deleted.....");
        DASH.set(this,{});
    }

    setFlag(){
        this.clicked = true;
        console.log(this.clicked,"setFlag");

    }

    get isClicked(){
        return this.clicked;
    }

    setStoreData(data) {
        DASH.set(this, data);
        //this.setCleanStorage1();
        //console.log(!(WO.get(this)));
    }

    get queryData(){

        return DASH.get(this);
    }

    static factory () {
        return new DashboardDomain();
    }
}

export default DashboardDomain;

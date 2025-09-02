import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import { DomainInterface } from "../../interfaces/domain.interface";

export type SfeDashboardDomainEventTypes = "";

const AP = new WeakMap();
const SFEDASH = new WeakMap();

@Injectable({
    providedIn: 'root',
})

export class SfeDashboardDomain extends EventQueueService<SfeDashboardDomainEventTypes, any> implements DomainInterface{
    businessUnit: string,
    allowDashboardConfig: boolean,
    operatorData: any,
    clicked: any;
    
    constructor() {
        super();
        this.clear();
        console.log("Domain");
        this.clicked = false;
        this.allowDashboardConfig = false;
        this.clearData();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {  

    }

    clearData() {
        SFEDASH.set( this, {} );
        this.operatorData = {};
    }

    setCleanStorage(){
        console.log("Deleted.....");
        SFEDASH.set(this,{});
    }

    setFlag(){
        this.clicked = true;
        console.log(this.clicked,"setFlag");
    }

    get isClicked(){
        return this.clicked;
    }

    setStoreData(data) {
        SFEDASH.set(this, data);
        //this.setCleanStorage1();
        //console.log(!(WO.get(this)));
    }

    get queryData(){
        return SFEDASH.get(this);
    }

    setOperatorRecord ( operatorRecord ) {
        this.operatorData.operatorRecord = operatorRecord;
    }

    getOperatorRecord () {
        return this.operatorData.operatorRecord;
    }

    setOperatorData ( result ) {
        this.operatorData = result;
    }

    getOperatorData () {
        return this.operatorData;
    }
}
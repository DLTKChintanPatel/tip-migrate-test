import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";

export type PurchasingDetailDomainEventTypes = 'PO_RECORD_CHANGED' | 'RECORD_DELETED';

const AP = new WeakMap();

@Injectable({
    providedIn: 'root',
})

export class PurchasingDetailDomain extends EventQueueService<PurchasingDetailDomainEventTypes, any> implements DomainInterface{
    businessUnit: string;
    tabInfoList: TabInfo[];
    readOnly: boolean;
    recordEdited: boolean;

    businessUnitToMenuItemAcessMap: any;
    
    constructor() {
        super();
        this.clear();
        this.tabInfoList = this.getTabSettings();
    }

    getTabSettings() {
        return [
            {
                title:'QUERY',
                url:'app.suppliermanagement.angularpurchasingdetail.querybuild',
                name:'tabQuery'
            },
            {
                title:'LIST',
                url:'app.suppliermanagement.angularpurchasingdetail.gridview',
                name:'tabGridView',
            },
            {
                title:'PO_LINE',
                url:'app.suppliermanagement.angularpurchasingdetail.poline',
                name:'tabPOLine',
            },
            {
                title:'SHIPMENTS',
                url:'app.suppliermanagement.angularpurchasingdetail.shipments',
                name:'tabShipments',
            },
            {
                title:'RECEIPTS',
                url:'app.suppliermanagement.angularpurchasingdetail.receipts',
                name:'tabReceipts',
            },
        ]
    }

    getTabInfoList() {
        return this.tabInfoList;
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {  

    }
}
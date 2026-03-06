import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { IpCriteria } from "src/sm_client/app/common/dataservice/domain/ipCriteria.model";
import { IpSetup } from "src/sm_client/app/common/dataservice/domain/ipSetup.model";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type IpDefaultCriteriaDomainEventType = "";

export interface IpCriteriaMod extends IpCriteria {
    isInstAttachmentRevised?: string,
    isDmAttachmentRevised?: string

}

@Injectable({
    providedIn: 'root'
})
export class IpDefaultCriteriaDomain extends EventQueueService<IpDefaultCriteriaDomainEventType,any> implements DomainInterface {

    modifiedCritRecord: IpCriteriaMod;
    ipSetup: IpSetup;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    allAttachmentBarSettings: TipAttachmentSettings[];
    critRecord: any;
    businessUnit: string;
    buIndependent: boolean;
    recordCreationInProcess: boolean;

    constructor() {

        super();
        this.activate();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    isBuIndependent() {
        return this.buIndependent;
    }

    activate() {
        this.buIndependent = false; 
        this.critRecord = {};
        this.recordCreationInProcess = false;
        this.modifiedCritRecord = null;
        this.ipSetup = null;
        this.allAttachmentBarComponents = [];
        this.allAttachmentBarSettings = [];
    }

    clear() {
        this.allAttachmentBarComponents = [];
        this.allAttachmentBarSettings = [];
    }

} 
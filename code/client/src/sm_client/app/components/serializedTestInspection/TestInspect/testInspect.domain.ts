import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { SnSetupDTO } from "src/sm_client/app/common/dataservice/dto/snSetupDTO.model";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { GOperation } from "src/sm_client/app/common/dataservice/domain/gOperation.model";
import { DomainInterface } from "../../../interfaces/domain.interface";

export type TestInspectEvents = "";
@Injectable({
    providedIn: "root"
})
export class TestInspectDomain extends EventQueueService<TestInspectEvents,any> implements DomainInterface {
    userData: any;
    currentTestInspection: any;
    allAttachmentBarSettings: any[];
    snSetup: SnSetupDTO;
    operation: GOperation;
    workOrder: any;
    isMultiple: boolean;
    allAttachmentBarComponents: TipAttachmentBarComponent[] = [];
    sfeViewOnly: boolean;
    stepQty: number;

    constructor () {
        super();
        this.userData = {};
        this.currentTestInspection = {};
        this.allAttachmentBarSettings = [];
        this.sfeViewOnly = false;
    }

    onBusinessUnitUpdated(userData: any): void {
        this.setUserData(userData);
    }

    setUserData(userData: any): void {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

    clear(): void {

    }
}
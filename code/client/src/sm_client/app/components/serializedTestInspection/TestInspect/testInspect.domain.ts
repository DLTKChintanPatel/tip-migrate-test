import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { SnSetupDTO } from "src/sm_client/app/common/dataservice/dto/snSetupDTO.model";
import { snSetupResponseDTO } from "src/sm_client/app/common/dataservice/dto/snSetupResponseDTO.model";
import { TipAttachmentBarComponent } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";

export type TestInspectEvents = "";
@Injectable({
    providedIn: "root"
})
export class TestInspectDomain extends EventQueueService<TestInspectEvents,any> implements DomainInterface {
    userData: any;
    currentTestInspection: any;
    allAttachmentBarSettings: any[];
    snSetup: SnSetupDTO;
    operation: any;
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
        this.setUserData(userData)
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
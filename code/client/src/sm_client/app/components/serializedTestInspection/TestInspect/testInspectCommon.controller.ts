import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { TestInspectDomain } from "./testInspect.domain";

export class TestInspectCommonController extends BaseComponentController {
    getGoingToState(): any {
        throw new Error("Method not implemented.");
    }
    getGoingToStateParams() {
        throw new Error("Method not implemented.");
    }
    constructor(public name: string, public domain: TestInspectDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService) {
            super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
            this.domain.allAttachmentBarSettings = [];
            super.activate();
        }
}
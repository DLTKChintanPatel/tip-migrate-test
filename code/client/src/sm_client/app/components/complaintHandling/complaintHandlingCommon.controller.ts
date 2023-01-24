import { NotificationService } from "../../common/notification/notification.svc";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";

export class ComplaintHandlingCommonController extends BaseComponentController {
    constructor(public name: string, public domain: ComplaintHandlingDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, 
        public complaintHandlingService: ComplaintHandlingService) {
            super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
    }

    onInit() {
        super.onInit();
    }
}
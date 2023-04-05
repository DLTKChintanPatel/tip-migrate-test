import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { MessageDialogBoxAngularService } from "../../messageDialogBoxAngular/messageDialogBoxAngular.service";
import { TestInspectDomain } from "./testInspect.domain";

export class TestInspectCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxAngularService;
    angularDataService: AngularDataService;
    constructor(public name: string, public domain: TestInspectDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService) {
            super(name, tipSharedService.angularDataService, tipSharedService.uiRouter, domain, tipSharedService);
            this.domain.allAttachmentBarSettings = [];
            super.activate();
            this.messageDialogBoxService = tipSharedService.messageDialogBoxAngularService;
            this.angularDataService = tipSharedService.angularDataService;
        }
}
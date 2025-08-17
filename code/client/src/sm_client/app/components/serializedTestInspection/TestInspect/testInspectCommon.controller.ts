import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import { NotificationService } from "../../../common/notification/notification.service";
import { TipSharedService } from "../../../sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { TestInspectDomain } from "./testInspect.domain";

export class TestInspectCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    angularDataService: AngularDataService;
    constructor(public name: string, public domain: TestInspectDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService) {
            super(name, tipSharedService.angularDataService, tipSharedService.uiRouter, domain, tipSharedService);
            this.domain.allAttachmentBarSettings = [];
            super.activate();
            this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
            this.angularDataService = tipSharedService.angularDataService;
        }
}
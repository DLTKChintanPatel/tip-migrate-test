import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import BaseComponentController from "../../baseComponent.controller";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { TestInspectDomain } from "./testInspect.domain";

export class TestInspectCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    angularDataService: AngularDataService;
    constructor(public name: string, public domain: TestInspectDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService, public navigationService: NavigationService, router: Router) {
            super(name, tipSharedService.angularDataService, navigationService, domain, tipSharedService, router);
            this.domain.allAttachmentBarSettings = [];
            super.activate();
            this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
            this.angularDataService = tipSharedService.angularDataService;
        }
}
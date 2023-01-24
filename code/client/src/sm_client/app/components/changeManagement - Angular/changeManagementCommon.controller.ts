import { UIRouter } from "@uirouter/core";
import lodash from "lodash";
import DataService from "../../common/dataservice/dataService";
import { NotificationService } from "../../common/notification/notification.svc";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";
import MessageDialogBoxService from "../messageDialogBox/messageDialogBox.service";
import { ChangeManagementDomain } from "./changeManagement.domain";
import { ChangeManagementService } from "./changeManagement.svc";

export class ChangemanagementCommonController extends BaseComponentController {
    dataService: DataService;
    uiRouter: UIRouter;
    messageDialogBoxService: MessageDialogBoxService;
    constructor(public name: string, public domain: ChangeManagementDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService, public changeManagementService: ChangeManagementService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
        this.dataService = tipSharedService.dataService;
        this.uiRouter = tipSharedService.uiRouter;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain.userHasEditAccess = lodash.get(this, 'userData.menuAccessMap.APQfrmApqProcess1075.accessType') == 'E';
    }
}
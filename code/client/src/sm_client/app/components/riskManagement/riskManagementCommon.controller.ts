import lodash from "lodash";
import { NotificationService } from "../../common/notification/notification.svc";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";
import { MessageDialogBoxAngularService } from "../messageDialogBoxAngular/messageDialogBoxAngular.service";
import { RiskManagementDomain } from "./riskManagement.domian";
import { RiskManagementService } from "./riskManagement.svc";

export class RiskManagementCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxAngularService;
    constructor(public name: string, public domain: RiskManagementDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService, public changeManagementService: RiskManagementService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
        this.dataService = tipSharedService.dataService;
        this.uiRouter = tipSharedService.uiRouter;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxAngularService;
        this.tipSharedService = tipSharedService;
        this.domain.userHasEditAccess = lodash.get(this, 'userData.menuAccessMap.CMfrmCmProcess1130.accessType') == 'E';
    }
}
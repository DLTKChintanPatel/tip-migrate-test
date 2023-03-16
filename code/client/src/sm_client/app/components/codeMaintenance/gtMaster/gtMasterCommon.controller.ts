import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { GtMasterDomain } from "./gtMaster.domain";
import { GtMasterService } from "./gtMaster.service";

export class GtMasterCommonController extends BaseComponentController  {
    constructor(public name: string, 
        public gtMasterService: GtMasterService,
        public domain: GtMasterDomain,
        public tipSharedService: TipSharedService,
        public notificationService: NotificationService) {
            super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
    }
}
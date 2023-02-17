import { NotificationService } from "../../common/notification/notification.svc";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";
import { FailureModeEffectsDomain } from "./failureModeEffects.domain";
import { FailureModeEffectsService } from "./failureModeEffects.service";

export class FailureModeEffectsCommonController extends BaseComponentController {
    constructor(public name: string, 
        public failureModeEffectsService: FailureModeEffectsService,
        public domain: FailureModeEffectsDomain,
        public tipSharedService: TipSharedService,
        public notificationService: NotificationService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
    }
}
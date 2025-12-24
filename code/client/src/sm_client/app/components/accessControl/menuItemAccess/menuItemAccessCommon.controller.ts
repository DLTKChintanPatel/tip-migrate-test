'use strict';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { MenuItemAccessDomain } from "./menuItemAccess.domain";
import { Router } from '@angular/router';

export class MenuItemAccessCommonController extends BaseComponentController {

    constructor(name: string, public domain: MenuItemAccessDomain, public tipSharedService: TipSharedService, protected router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
        this.activate();
    }

    activate() {
        super.activate();
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        switch (eventType) {
            case "stateChange":
                if (transitionInfo.goingToState.includes("/menuitemaccessdetails") && !this.domain.currentSelectedModule) {
                    return false;
                }
                if (transitionInfo.goingToState.includes("/securitygrouplist") && this.domain.accessTypeChanged) {
                    return false;
                }
                super.cleanup();
                
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                break;
        }

        return true;
    }
}

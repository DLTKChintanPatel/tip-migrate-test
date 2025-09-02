'use strict';
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { MenuItemAccessDomain } from "./menuItemAccess.domain";

export class MenuItemAccessCommonController extends BaseComponentController {

    constructor(name: string, public menuItemAccessDomain: MenuItemAccessDomain, public tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, menuItemAccessDomain, tipSharedService);
        this.activate();
    }

    activate() {
        super.activate();
    }
}

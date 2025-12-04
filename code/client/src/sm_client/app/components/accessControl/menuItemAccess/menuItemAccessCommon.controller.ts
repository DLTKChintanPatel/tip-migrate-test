'use strict';
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { MenuItemAccessDomain } from "./menuItemAccess.domain";
import { Router } from '@angular/router';

export class MenuItemAccessCommonController extends BaseComponentController {

    constructor(name: string, public menuItemAccessDomain: MenuItemAccessDomain, public tipSharedService: TipSharedService, protected router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, menuItemAccessDomain, tipSharedService, router);
        this.activate();
    }

    activate() {
        super.activate();
    }
}

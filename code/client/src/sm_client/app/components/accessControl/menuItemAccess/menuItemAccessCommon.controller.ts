// LINT_TAG 1A4E0C5D71B37DA7C22534486558A8730473F999C22ED15E7E9057C2539E982C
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

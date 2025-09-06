import { Router } from '@angular/router';

import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GageRRDomain } from "./gageRR.domain";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

export class GageRRCommonController extends BaseComponentController {
    domain: GageRRDomain;
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, gageRRDomain: GageRRDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, gageRRDomain, tipSharedService, router);
        this.domain = gageRRDomain;
    }

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.router.navigate([this.navigationService.getRouteForState(tab.url)]);
        }
    }

    markChanged() {
        this.domain.dataChanged = true;
    }

    clearChanged() {
        this.domain.dataChanged = false;
    }
}
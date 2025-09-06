import { Router } from '@angular/router';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { PartGroupDomain } from "./partGroup.domain";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";

export class PartGroupCommonController extends BaseComponentController {
    domain: PartGroupDomain;
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, partGroupDomain: PartGroupDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, partGroupDomain, tipSharedService, router);
        this.domain = partGroupDomain;
    }

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.router.navigate([this.navigationService.getRouteForState(tab.url)]);
        }
    }
}
import { Router } from '@angular/router';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { WarehouseDomain } from "./warehouse.domain";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";

export class WarehouseCommonController extends BaseComponentController {
    domain: WarehouseDomain;
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, warehouseDomain: WarehouseDomain, tipSharedService: TipSharedService, protected router: Router) {
        super(name, angularDataService, navigationService, warehouseDomain, tipSharedService, router);
        this.domain = warehouseDomain;
    }

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.router.navigate([this.navigationService.getRouteForState(tab.url)]);
        }
    }
}
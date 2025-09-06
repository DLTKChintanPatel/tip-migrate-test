import { Router } from '@angular/router';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { InspectionLevelToLotQtyDomain } from "./inspectionLevelToLotQty.domain";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";

export class InspectionLevelToLotQtyCommonController extends BaseComponentController {
    domain: InspectionLevelToLotQtyDomain;
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, inspectionLevelToLotQtyDomain: InspectionLevelToLotQtyDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, inspectionLevelToLotQtyDomain, tipSharedService, router);
        this.domain = inspectionLevelToLotQtyDomain;
    }

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.router.navigate([this.navigationService.getRouteForState(tab.url)]);
        }
    }
}
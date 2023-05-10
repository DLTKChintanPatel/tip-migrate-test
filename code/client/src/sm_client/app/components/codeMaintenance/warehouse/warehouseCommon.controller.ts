import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

import { UIRouter } from "@uirouter/core";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { WarehouseDomain } from "./warehouse.domain";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";

export class WarehouseCommonController extends BaseComponentController {
    domain: WarehouseDomain;
    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter, warehouseDomain: WarehouseDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, warehouseDomain, tipSharedService);
        this.domain = warehouseDomain;
    }

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.uiRouter.stateService.go(tab.url);
        }
    }
}
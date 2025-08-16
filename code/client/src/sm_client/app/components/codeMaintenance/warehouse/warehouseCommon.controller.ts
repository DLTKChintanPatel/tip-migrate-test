import { AngularDataService } from "../../../common/dataservice/angularDataService.service";

import { UIRouter } from "@uirouter/core";
import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from "../../../sharedTools/tipSharedService.service";
import { WarehouseDomain } from "./warehouse.domain";
import { TabInfo } from "../genericCodeMaintenance/genericCodeMaintenance.types";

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
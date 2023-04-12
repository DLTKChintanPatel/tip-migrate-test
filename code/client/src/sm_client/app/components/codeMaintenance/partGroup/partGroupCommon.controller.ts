import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

import { UIRouter } from "@uirouter/core";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { PartGroupDomain } from "./partGroup.domain";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";

export class PartGroupCommonController extends BaseComponentController {
    domain: PartGroupDomain;
    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter, partGroupDomain: PartGroupDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, partGroupDomain, tipSharedService);
        this.domain = partGroupDomain;
    }

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.uiRouter.stateService.go(tab.url);
        }
    }
}
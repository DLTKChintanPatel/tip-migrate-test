import DataService from "src/sm_client/app/common/dataservice/dataService";

import { UIRouter } from "@uirouter/core";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AngularPartGroupDomain } from "./angularPartGroup.domain";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";

export class AngularPartGroupCommonController extends BaseComponentController {
    domain: AngularPartGroupDomain;
    constructor(name: string, dataService: DataService, uiRouter: UIRouter, angularPartGroupDomain: AngularPartGroupDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, angularPartGroupDomain, tipSharedService);
        this.domain = angularPartGroupDomain;
    }

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.uiRouter.stateService.go(tab.url);
        }
    }
}
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

import { UIRouter } from "@uirouter/core";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TempEmptyParentDomain } from "./tempEmptyParent.domain";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";

export class TempEmptyParentCommonController extends BaseComponentController {
    domain: TempEmptyParentDomain;
    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter, tempEmptyParentDomain: TempEmptyParentDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, tempEmptyParentDomain, tipSharedService);
        this.domain = tempEmptyParentDomain;
    }

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.uiRouter.stateService.go(tab.url);
        }
    }
}
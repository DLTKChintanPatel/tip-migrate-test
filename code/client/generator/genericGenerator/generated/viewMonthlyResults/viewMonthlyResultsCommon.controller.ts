import DataService from "src/sm_client/app/common/dataservice/dataService";

import { UIRouter } from "@uirouter/core";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ViewMonthlyResultsDomain } from "./viewMonthlyResults.domain";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";

export class ViewMonthlyResultsCommonController extends BaseComponentController {
    domain: ViewMonthlyResultsDomain;
    constructor(name: string, dataService: DataService, uiRouter: UIRouter, viewMonthlyResultsDomain: ViewMonthlyResultsDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, viewMonthlyResultsDomain, tipSharedService);
        this.domain = viewMonthlyResultsDomain;
    }

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.uiRouter.stateService.go(tab.url);
        }
    }
}
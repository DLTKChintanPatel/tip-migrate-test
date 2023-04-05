import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

import { UIRouter } from "@uirouter/core";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GageRRDomain } from "./gageRR.domain";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";


export class GageRRCommonController extends BaseComponentController {
    domain: GageRRDomain;
    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter, gageRRDomain: GageRRDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, gageRRDomain, tipSharedService);
        this.domain = gageRRDomain;
    }

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.uiRouter.stateService.go(tab.url);
        }
    }

    
    markChanged() {
        this.domain.dataChanged = true;
    }

    clearChanged() {
        this.domain.dataChanged = false;
    }
}
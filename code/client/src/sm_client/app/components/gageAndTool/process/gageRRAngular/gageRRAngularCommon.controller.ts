import DataService from "src/sm_client/app/common/dataservice/dataService";

import { UIRouter } from "@uirouter/core";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GageRRAngularDomain } from "./gageRRAngular.domain";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";


export class GageRRAngularCommonController extends BaseComponentController {
    domain: GageRRAngularDomain;
    constructor(name: string, dataService: DataService, uiRouter: UIRouter, gageRRAngularDomain: GageRRAngularDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, gageRRAngularDomain, tipSharedService);
        this.domain = gageRRAngularDomain;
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
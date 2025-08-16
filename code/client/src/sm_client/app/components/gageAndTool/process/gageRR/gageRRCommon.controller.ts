
import { UIRouter } from "@uirouter/core";
import BaseComponentController from "../../../baseComponent.controller";
import { TipSharedService } from "../../../../sharedTools/tipSharedService.service";
import { GageRRDomain } from "./gageRR.domain";
import { TabInfo } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";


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
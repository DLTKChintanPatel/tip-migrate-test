import { AngularDataService } from "../../../common/dataservice/angularDataService.service";

import { UIRouter } from "@uirouter/core";
import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from "../../../sharedTools/tipSharedService.service";
import { PartGroupDomain } from "./partGroup.domain";
import { TabInfo } from "../genericCodeMaintenance/genericCodeMaintenance.types";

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
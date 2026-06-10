import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

import { UIRouter } from "@uirouter/core";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SpecificCalibrationDomain } from "./SpecificCalibration.domain";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";

export class SpecificCalibrationCommonController extends BaseComponentController {
    domain: SpecificCalibrationDomain;
    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter, SpecificCalibrationDomain: SpecificCalibrationDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, SpecificCalibrationDomain, tipSharedService);
        this.domain = SpecificCalibrationDomain;
    }

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.uiRouter.stateService.go(tab.url);
        }
    }
}
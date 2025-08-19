import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

// MIGRATION: Replacing UI-Router with NavigationService
// import { UIRouter } from "@uirouter/core";
import { NavigationService } from "../../services/navigation.service";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SpecificCalibrationDomain } from "./SpecificCalibration.domain";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";

export class SpecificCalibrationCommonController extends BaseComponentController {
    domain: SpecificCalibrationDomain;
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, SpecificCalibrationDomain: SpecificCalibrationDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, navigationService, SpecificCalibrationDomain, tipSharedService);
        this.domain = SpecificCalibrationDomain;
    }

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            // MIGRATION: UI-Router replaced with NavigationService
            this.navigationService.navigate(tab.url);
        }
    }
}
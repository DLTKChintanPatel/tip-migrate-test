import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

// MIGRATION: Replacing UI-Router with NavigationService
// import { UIRouter } from "@uirouter/core";
import { NavigationService } from "../../services/navigation.service";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TempEmptyParentDomain } from "./tempEmptyParent.domain";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";

export class TempEmptyParentCommonController extends BaseComponentController {
    domain: TempEmptyParentDomain;
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, tempEmptyParentDomain: TempEmptyParentDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, navigationService, tempEmptyParentDomain, tipSharedService);
        this.domain = tempEmptyParentDomain;
    }

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            // MIGRATION: UI-Router replaced with NavigationService
            this.navigationService.navigate(tab.url);
        }
    }
}
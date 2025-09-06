import { Router } from '@angular/router';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ViewMonthlyResultsDomain } from "./viewMonthlyResults.domain";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { ViewMonthlyResultsService } from "./viewMonthlyResults.service";

export class ViewMonthlyResultsCommonController extends BaseComponentController {
    domain: ViewMonthlyResultsDomain;
    viewMonthlyResultsService: ViewMonthlyResultsService;

    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, viewMonthlyResultsDomain: ViewMonthlyResultsDomain, tipSharedService: TipSharedService, viewMonthlyResultsService: ViewMonthlyResultsService, protected router: Router) {
        super(name, angularDataService, navigationService, viewMonthlyResultsDomain, tipSharedService, router);
        this.domain = viewMonthlyResultsDomain;
        this.viewMonthlyResultsService = viewMonthlyResultsService;
    }

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.router.navigate([this.navigationService.getRouteForState(tab.url)]);
        }
    }

    selectPOLine(rowData) {
        this.viewMonthlyResultsService.resultsFilters.supplierHeader = rowData.supplier;
        this.viewMonthlyResultsService.resultsFilters.supplierNameHeader = rowData.supplierName;
        //this.service.resultsFilters.businessUnitHeader = rowData.businessUnit;
        // TODO: Fix hlog usage - $log.info('rowData', rowData);
        this.viewMonthlyResultsService.getSelectedSupplierMonthlyResults(rowData.supplier);
    }
}
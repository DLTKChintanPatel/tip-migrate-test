import DataService from "src/sm_client/app/common/dataservice/dataService";

import { UIRouter } from "@uirouter/core";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ViewMonthlyResultsDomain } from "./viewMonthlyResults.domain";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { ViewMonthlyResultsService } from "./viewMonthlyResults.service";
import $log from 'hlog';

export class ViewMonthlyResultsCommonController extends BaseComponentController {
    domain: ViewMonthlyResultsDomain;
    viewMonthlyResultsService: ViewMonthlyResultsService;

    constructor(name: string, dataService: DataService, uiRouter: UIRouter, viewMonthlyResultsDomain: ViewMonthlyResultsDomain, tipSharedService: TipSharedService,
                viewMonthlyResultsService: ViewMonthlyResultsService) {
        super(name, dataService, uiRouter, viewMonthlyResultsDomain, tipSharedService);
        this.domain = viewMonthlyResultsDomain;
        this.viewMonthlyResultsService = viewMonthlyResultsService;
    }

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.uiRouter.stateService.go(tab.url);
        }
    }

    selectPOLine(rowData) {
        this.viewMonthlyResultsService.resultsFilters.supplierHeader = rowData.supplier;
        this.viewMonthlyResultsService.resultsFilters.supplierNameHeader = rowData.supplierName;
        //this.service.resultsFilters.businessUnitHeader = rowData.businessUnit;
        $log.info('rowData', rowData);
        this.viewMonthlyResultsService.getSelectedSupplierMonthlyResults(rowData.supplier);
    }
}
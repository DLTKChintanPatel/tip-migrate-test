import { UIRouter } from "@uirouter/core";
import $log from 'hlog';

import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from "../../../sharedTools/tipSharedService.service";
import { ViewMonthlyResultsDomain } from "./viewMonthlyResults.domain";
import { TabInfo } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { ViewMonthlyResultsService } from "./viewMonthlyResults.service";

export class ViewMonthlyResultsCommonController extends BaseComponentController {
    domain: ViewMonthlyResultsDomain;
    viewMonthlyResultsService: ViewMonthlyResultsService;

    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter, viewMonthlyResultsDomain: ViewMonthlyResultsDomain,
        tipSharedService: TipSharedService, viewMonthlyResultsService: ViewMonthlyResultsService) {
        super(name, angularDataService, uiRouter, viewMonthlyResultsDomain, tipSharedService);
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
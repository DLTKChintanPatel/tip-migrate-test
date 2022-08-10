import DataService from "src/sm_client/app/common/dataservice/dataService";

import { UIRouter } from "@uirouter/core";
import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AmToCaRelationReportDomain } from "./amToCaRelationReport.domain";

export class AmToCaRelationReportCommonController extends BaseComponentController {
    constructor(name: string, dataService: DataService, uiRouter: UIRouter, amToCaRelationReportDomain: AmToCaRelationReportDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, amToCaRelationReportDomain, tipSharedService);
    }
}
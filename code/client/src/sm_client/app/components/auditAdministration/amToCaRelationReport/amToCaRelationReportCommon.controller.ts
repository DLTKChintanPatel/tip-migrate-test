import { AngularDataService } from "../../../common/dataservice/angularDataService.service";

import { UIRouter } from "@uirouter/core";
import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from "../../../sharedTools/tipSharedService.service";
import { AmToCaRelationReportDomain } from "./amToCaRelationReport.domain";

export class AmToCaRelationReportCommonController extends BaseComponentController {
    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter, amToCaRelationReportDomain: AmToCaRelationReportDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, amToCaRelationReportDomain, tipSharedService);
    }
}
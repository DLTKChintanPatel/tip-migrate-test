import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AmToCaRelationReportDomain } from "./amToCaRelationReport.domain";

export class AmToCaRelationReportCommonController extends BaseComponentController {
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, amToCaRelationReportDomain: AmToCaRelationReportDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, navigationService, amToCaRelationReportDomain, tipSharedService);
    }
}
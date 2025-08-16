import BaseComponentController from "../../../../baseComponent.controller";
import { TipSharedService } from "../../../../../sharedTools/tipSharedService.service";
import { BusinessUnitSetupDomain } from "../../businessUnitSetup.domain";
import { BusinessUnitEmailIntegrationDomain } from "./businessUnitEmailIntegration.domain";
import { BusinessUnitEmailIntegrationService } from "./businessUnitEmailIntegration.service";


export class BusinessUnitEmailIntegrationCommonController extends BaseComponentController {

    constructor(name: string,
        domain: BusinessUnitEmailIntegrationDomain, businessSetupDomain: BusinessUnitSetupDomain,
        tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, tipSharedService.uiRouter, domain, tipSharedService);

    }


    booleanToTF(val: string): string {
        return val == "true" ? "T" : "F";
    }

    TFtoBoolean(val: string): boolean {
        return val == "T" ? true : false;
    }

    TFToStringForm(val: string): string {
        return val == "T" ? "true" : "false";
    }
}
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { BusinessUnitSetupDomain } from "../businessUnitSetup.domain";
import { BusinessUnitSetupService } from "../businessUnitSetup.service";
import { BusinessUnitSetupCommonController } from "../businessUnitSetupCommon.controller";

export class BusinessUnitInterfaceCommonController extends BusinessUnitSetupCommonController {

    constructor(name: string, domain: BusinessUnitSetupDomain, tipSharedService: TipSharedService, businessUnitSetupService
        : BusinessUnitSetupService, router: Router) {

        super(name, domain, tipSharedService, businessUnitSetupService, router);
    }
}
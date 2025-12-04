import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import BaseComponentController from "../../baseComponent.controller";
import { IpDefaultCriteriaDomain } from "./ipDefaultCriteria.domain";

export default class IpDefaultCriteriaController extends BaseComponentController {

    constructor(name: string, domain: IpDefaultCriteriaDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);

    }
}
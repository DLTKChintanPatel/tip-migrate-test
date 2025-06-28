import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { IpDefaultCriteriaDomain } from "./ipDefaultCriteria.domain";





export default class IpDefaultCriteriaController extends BaseComponentController {

    constructor(name: string, domain: IpDefaultCriteriaDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, tipSharedService.uiRouter, domain, tipSharedService);

        
    }
}
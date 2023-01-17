'use strict';

import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";

export class DmTypeCommonController extends BaseComponentController {
    constructor(public name: string, domain: DomainInterface|null, public tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
    }
    
}
import dataService from "src/sm_client/app/common/dataservice/dataService";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { DmProcessDomain } from "./dmProcess.domain";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { DmProcessService } from "./dmProcess.service";



export class DmProcessCommonController extends BaseComponentController {
    constructor(public name: string, public domain: DmProcessDomain, public tipSharedService: TipSharedService, 
            public dmProcessService: DmProcessService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);

    }
}
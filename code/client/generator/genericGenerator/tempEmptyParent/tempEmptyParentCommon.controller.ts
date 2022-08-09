import DataService from "src/sm_client/app/common/dataservice/dataService";

import { UIRouter } from "@uirouter/core";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TempEmptyParentDomain } from "./tempEmptyParent.domain";

export class TempEmptyParentCommonController extends BaseComponentController {
    constructor(name: string, dataService: DataService, uiRouter: UIRouter, tempEmptyParentDomain: TempEmptyParentDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, tempEmptyParentDomain, tipSharedService);
    }
}
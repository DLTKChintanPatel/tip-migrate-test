import DataService from "src/sm_client/app/common/dataservice/dataService";

import { UIRouter } from "@uirouter/core";
import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { WarehouseDomain } from "./warehouse.domain";

export class WarehouseCommonController extends BaseComponentController {
    constructor(name: string, dataService: DataService, uiRouter: UIRouter, warehouseDomain: WarehouseDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, warehouseDomain, tipSharedService);
    }
}
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { InventoryMasterService } from "./inventoryMaster.service";
import { InventoryMasterDomain } from "./inventoryMaster.domain";

export class InventoryMasterCommonController extends BaseComponentController {
    constructor(public name: string, 
        public inventoryMasterService: InventoryMasterService,
        public domain: InventoryMasterDomain,
        public tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
    }
}
import { UIRouter } from "@uirouter/core";
import { AngularDataService } from "../../common/dataservice/angularDataService.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { objectIsEmpty } from "../../utils/objectUtils";
import BaseComponentController from "../baseComponent.controller";


export class DocumentManagementController extends BaseComponentController {
    
    constructor(name: string ,angularDataService: AngularDataService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, null, tipSharedService);

    }
   
}
import { UIRouter } from "@uirouter/core";
import DataService from "../../common/dataservice/dataService";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { objectIsEmpty } from "../../utils/objectUtils";
import BaseComponentController from "../baseComponent.controller";


export class DocumentManagementController extends BaseComponentController {
    
    constructor(name: string ,dataService: DataService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, null, tipSharedService);

    }
   
}
import { AngularDataService } from "../../common/dataservice/angularDataService.service";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { objectIsEmpty } from "../../utils/objectUtils";
import BaseComponentController from "../baseComponent.controller";

export class DocumentManagementController extends BaseComponentController {
    
    constructor(name: string ,angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super(name, angularDataService, navigationService, null, tipSharedService);

    }
   
}
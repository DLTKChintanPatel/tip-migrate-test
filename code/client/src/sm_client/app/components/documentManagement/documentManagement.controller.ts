import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';
import { Router } from '@angular/router';
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import BaseComponentController from "../baseComponent.controller";

export class DocumentManagementController extends BaseComponentController {
    
    constructor(name: string ,angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, null, tipSharedService, router);

    }
   
}
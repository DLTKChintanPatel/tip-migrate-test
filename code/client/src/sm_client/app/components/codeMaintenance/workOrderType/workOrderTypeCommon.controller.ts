import { Router } from '@angular/router';
import BaseComponentController from "../../baseComponent.controller";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import {WorkOrderTypeDomain} from "./workOrderType.domain";

export class WorkOrderTypeCommonController extends BaseComponentController {
    navigationService: NavigationService;
    domain: WorkOrderTypeDomain;
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, workOrderTypeDomain: WorkOrderTypeDomain, messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, workOrderTypeDomain, tipSharedService, router);
        // Removed UI-Router reference - replaced with NavigationService
        this.domain = workOrderTypeDomain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmWorkOrderType953", "NOT_AUTHORIZED");
        this.domain.viewOnly = !(this.userData?.menuAccessMap?.MDfrmWorkOrderType953?.accessType == "E");
    }

    navToListTab() {
        this.router.navigate(['/app/codemaintenance/workordertype/workordertypelist']);
    }

    navToQueryTab() {
        this.router.navigate(['/app/codemaintenance/workordertype/workordertypequery']);
    }

    navToFormViewTab() {
        this.router.navigate(['/app/codemaintenance/workordertype/workordertypeformview']);
    }

}

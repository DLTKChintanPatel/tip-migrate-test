// LINT_TAG 6C1C8C25D54D0118574C2DF1CF0ADE8597FF4323E64598396A1D61A5F9DE5F9F
'use strict';
import BaseComponentController from "../../baseComponent.controller";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ProductSubgroupDomain } from "./productSubgroup.domain";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
export class ProductSubgroupCommonController extends BaseComponentController {
    navigationService: NavigationService;
    domain: ProductSubgroupDomain;
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, productSubgroupDomain: ProductSubgroupDomain,
                messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService) {
        super(name, angularDataService, navigationService, productSubgroupDomain, tipSharedService);
        // Removed UI-Router reference - replaced with NavigationService
        this.domain = productSubgroupDomain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmProductSubGroup953", "NOT_AUTHORIZED");
        this.domain.viewOnly = !(this.userData?.menuAccessMap?.MDfrmProductSubGroup953?.accessType == "E");
    }

    navToListTab() {
        this.navigationService.goToState('app.codemaintenance.productsubgroup.productsubgrouplist');
    }

    navToQueryTab() {
        this.navigationService.goToState('app.codemaintenance.productsubgroup.productsubgroupquery');
    }

    navToFormViewTab() {
        this.navigationService.goToState('app.codemaintenance.productsubgroup.productsubgroupformview');
    }

}

'use strict';
import { Router } from '@angular/router';
import BaseComponentController from "../../baseComponent.controller";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ProductSubgroupDomain } from "./productSubgroup.domain";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";

export class ProductSubgroupCommonController extends BaseComponentController {
    navigationService: NavigationService;
    domain: ProductSubgroupDomain;

    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, productSubgroupDomain: ProductSubgroupDomain, messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, productSubgroupDomain, tipSharedService, router);
        this.domain = productSubgroupDomain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmProductSubGroup953", "NOT_AUTHORIZED");
        this.domain.viewOnly = !(this.userData?.menuAccessMap?.MDfrmProductSubGroup953?.accessType == "E");
    }

    navToListTab() {
        this.navigate(['/app/codemaintenance/productsubgroup/productsubgrouplist']);
    }

    navToQueryTab() {
        this.navigate(['/app/codemaintenance/productsubgroup/productsubgroupquery']);
    }

    navToFormViewTab() {
        this.navigate(['/app/codemaintenance/productsubgroup/productsubgroupformview']);
    }

}

// LINT_TAG 6C1C8C25D54D0118574C2DF1CF0ADE8597FF4323E64598396A1D61A5F9DE5F9F
'use strict';
import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import { ProductSubgroupDomain } from "./productSubgroup.domain";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import {UIRouter} from "@uirouter/core";

export class ProductSubgroupCommonController extends BaseComponentController {
    uiRouter: UIRouter;
    domain: ProductSubgroupDomain;
    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter, productSubgroupDomain: ProductSubgroupDomain,
                messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, productSubgroupDomain, tipSharedService);
        this.uiRouter = uiRouter;
        this.domain = productSubgroupDomain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmProductSubGroup953", "NOT_AUTHORIZED");
        this.domain.viewOnly = !(this.userData?.menuAccessMap?.MDfrmProductSubGroup953?.accessType == "E");
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.codemaintenance.productsubgroup.productsubgrouplist');
    }

    navToQueryTab() {
        this.uiRouter.stateService.go('app.codemaintenance.productsubgroup.productsubgroupquery');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.productsubgroup.productsubgroupformview');
    }

}

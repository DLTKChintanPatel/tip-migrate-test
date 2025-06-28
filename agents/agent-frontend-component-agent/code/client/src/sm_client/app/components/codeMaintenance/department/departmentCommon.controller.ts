// LINT_TAG 3B0571CF4DDBD97C72AF342AEA2E9DBE9681376F6E57C01620515574F92AA7C1
'use strict';

import BaseComponentController from "../../baseComponent.controller";
import {UIRouter} from "@uirouter/core";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import {DepartmentDomain} from "./department.domain";

export class DepartmentCommonController extends BaseComponentController {
    uiRouter: UIRouter;
    domain: DepartmentDomain;
    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter, departmentDomain: DepartmentDomain,
                messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService){
        super(name, angularDataService, uiRouter, departmentDomain, tipSharedService);
        this.uiRouter = uiRouter;
        this.domain = departmentDomain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("ACfrmGDepartments330", "NOT_AUTHORIZED");
        this.domain.viewOnly = !(this.userData?.menuAccessMap?.ACfrmGDepartments330?.accessType == "E");
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.codemaintenance.department.departmentlist');
    }

    navToQueryTab() {
        this.uiRouter.stateService.go('app.codemaintenance.department.departmentquery');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.department.departmentformview');
    }
}
// LINT_TAG 3B0571CF4DDBD97C72AF342AEA2E9DBE9681376F6E57C01620515574F92AA7C1
'use strict';

import BaseComponentController from "../../baseComponent.controller";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import {DepartmentDomain} from "./department.domain";

export class DepartmentCommonController extends BaseComponentController {
    navigationService: NavigationService;
    domain: DepartmentDomain;
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, departmentDomain: DepartmentDomain,
                messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService){
        super(name, angularDataService, navigationService, departmentDomain, tipSharedService);
        // Removed UI-Router reference - replaced with NavigationService
        this.domain = departmentDomain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("ACfrmGDepartments330", "NOT_AUTHORIZED");
        this.domain.viewOnly = !(this.userData?.menuAccessMap?.ACfrmGDepartments330?.accessType == "E");
    }

    navToListTab() {
        this.navigationService.goToState('app.codemaintenance.department.departmentlist');
    }

    navToQueryTab() {
        this.navigationService.goToState('app.codemaintenance.department.departmentquery');
    }

    navToFormViewTab() {
        this.navigationService.goToState('app.codemaintenance.department.departmentformview');
    }
}
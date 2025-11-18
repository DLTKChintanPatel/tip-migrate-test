'use strict';

import { Router } from '@angular/router';
import BaseComponentController from "../../baseComponent.controller";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import {ProgramCodeDomain} from "./programCode.domain";

export class ProgramCodeCommonController extends BaseComponentController {
    navigationService: NavigationService;
    domain: ProgramCodeDomain;
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, programCodeDomain: ProgramCodeDomain, messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService, protected router: Router) {
        super(name, angularDataService, navigationService, programCodeDomain, tipSharedService, router);
        this.domain = programCodeDomain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmProgram953", "NOT_AUTHORIZED");
        this.domain.viewOnly = !(this.userData?.menuAccessMap?.MDfrmProgram953?.accessType == "E");
    }

    navToListTab() {
        this.navigate(['/app/codemaintenance/programcode/programcodelist']);
    }

    navToQueryTab() {
        this.navigate(['/app/codemaintenance/programcode/programcodequery']);
    }

    navToFormViewTab() {
        this.navigate(['/app/codemaintenance/programcode/programcodeformview']);
    }

}

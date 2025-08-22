'use strict';

import BaseComponentController from "../../baseComponent.controller";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import {ProgramCodeDomain} from "./programCode.domain";

export class ProgramCodeCommonController extends BaseComponentController {
    navigationService: NavigationService;
    domain: ProgramCodeDomain;
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, programCodeDomain: ProgramCodeDomain,
                messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService) {
        super(name, angularDataService, navigationService, programCodeDomain, tipSharedService);
        // Removed UI-Router reference - replaced with NavigationService
        this.domain = programCodeDomain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmProgram953", "NOT_AUTHORIZED");
        this.domain.viewOnly = !(this.userData?.menuAccessMap?.MDfrmProgram953?.accessType == "E");
    }

    navToListTab() {
        this.navigationService.goToState('app.codemaintenance.programcode.programcodelist');
    }

    navToQueryTab() {
        this.navigationService.goToState('app.codemaintenance.programcode.programcodequery');
    }

    navToFormViewTab() {
        this.navigationService.goToState('app.codemaintenance.programcode.programcodeformview');
    }

}

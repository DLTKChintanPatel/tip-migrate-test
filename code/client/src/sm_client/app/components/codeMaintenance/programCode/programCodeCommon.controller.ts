'use strict';

import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import {UIRouter} from "@uirouter/core";
import {ProgramCodeDomain} from "./programCode.domain";

export class ProgramCodeCommonController extends BaseComponentController {
    uiRouter: UIRouter;
    domain: ProgramCodeDomain;
    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter, programCodeDomain: ProgramCodeDomain,
                messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, programCodeDomain, tipSharedService);
        this.uiRouter = uiRouter;
        this.domain = programCodeDomain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmProgram953", "NOT_AUTHORIZED");
        this.domain.viewOnly = !(this.userData?.menuAccessMap?.MDfrmProgram953?.accessType == "E");
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.codemaintenance.programcode.programcodelist');
    }

    navToQueryTab() {
        this.uiRouter.stateService.go('app.codemaintenance.programcode.programcodequery');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.programcode.programcodeformview');
    }

}

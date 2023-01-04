'use strict';

import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from "../../../common/dataservice/dataService";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import {UIRouter} from "@uirouter/core";
 import {WorkShiftDomain} from "./workShift.domain";

export class WorkShiftCommonController extends BaseComponentController {
    uiRouter: UIRouter;
    domain: WorkShiftDomain;
    constructor(name: string, dataService: DataService, uiRouter: UIRouter, workShiftDomain: WorkShiftDomain,
                messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, workShiftDomain, tipSharedService);
        this.uiRouter = uiRouter;
        this.domain = workShiftDomain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("ACfrmGWorkShift330", "NOT_AUTHORIZED");
        this.domain.viewOnly = !(this.userData?.menuAccessMap?.ACfrmGWorkShift330?.accessType == "E");
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }
    
    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }
}

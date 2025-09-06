'use strict';

import BaseComponentController from "../../baseComponent.controller";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import {WorkShiftDomain} from "./workShift.domain";

export class WorkShiftCommonController extends BaseComponentController {
    navigationService: NavigationService;
    domain: WorkShiftDomain;
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, workShiftDomain: WorkShiftDomain,
                messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, workShiftDomain, tipSharedService, router);
        // Removed UI-Router reference - replaced with NavigationService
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

import { Router } from '@angular/router';
'use strict';
import BaseComponentController from "../../baseComponent.controller";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import {ExportClassificationDomain} from "./exportClassification.domain";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";

export class ExportClassificationCommonController extends BaseComponentController {
    navigationService: NavigationService;
    domain: ExportClassificationDomain;
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, exportClassificationDomain: ExportClassificationDomain, messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, exportClassificationDomain, tipSharedService, router);
        // Removed UI-Router reference - replaced with NavigationService
        this.domain = exportClassificationDomain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("ACfrmExportClassification330", "NOT_AUTHORIZED");
        this.domain.viewOnly = !(this.userData?.menuAccessMap?.ACfrmExportClassification330?.accessType == "E");
    }

    navToQueryTab() {
        this.router.navigate(['/app/codemaintenance/exportclassification/exportclassificationquery']);
    }

    navToListTab() {
        this.router.navigate(['/app/codemaintenance/exportclassification/exportclassificationlist']);
    }

    navToFormViewTab() {
        this.router.navigate(['/app/codemaintenance/exportclassification/exportclassificationformview']);
    }
}
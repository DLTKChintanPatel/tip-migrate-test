// LINT_TAG 708ECE9B4D630F7F2D5E560682BB0D06E69B9F12BEA10E9062D288FA68CBE9FA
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
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, exportClassificationDomain: ExportClassificationDomain,
                messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService) {
        super(name, angularDataService, navigationService, exportClassificationDomain, tipSharedService);
        // Removed UI-Router reference - replaced with NavigationService
        this.domain = exportClassificationDomain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("ACfrmExportClassification330", "NOT_AUTHORIZED");
        this.domain.viewOnly = !(this.userData?.menuAccessMap?.ACfrmExportClassification330?.accessType == "E");
    }

    navToQueryTab() {
        this.navigationService.goToState('app.codemaintenance.exportclassification.exportclassificationquery');
    }

    navToListTab() {
        this.navigationService.goToState('app.codemaintenance.exportclassification.exportclassificationlist');
    }

    navToFormViewTab() {
        this.navigationService.goToState('app.codemaintenance.exportclassification.exportclassificationformview');
    }
}
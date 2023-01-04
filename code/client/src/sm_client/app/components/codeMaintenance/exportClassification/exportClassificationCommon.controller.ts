// LINT_TAG 708ECE9B4D630F7F2D5E560682BB0D06E69B9F12BEA10E9062D288FA68CBE9FA
'use strict';
import BaseComponentController from "../../baseComponent.controller";
import {UIRouter} from "@uirouter/core";
import {ExportClassificationDomain} from "./exportClassification.domain";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from "../../../common/dataservice/dataService";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";

export class ExportClassificationCommonController extends BaseComponentController {
    uiRouter: UIRouter;
    domain: ExportClassificationDomain;
    constructor(name: string, dataService: DataService, uiRouter: UIRouter, exportClassificationDomain: ExportClassificationDomain,
                messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, exportClassificationDomain, tipSharedService);
        this.uiRouter = uiRouter;
        this.domain = exportClassificationDomain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("ACfrmExportClassification330", "NOT_AUTHORIZED");
        this.domain.viewOnly = !(this.userData?.menuAccessMap?.ACfrmExportClassification330?.accessType == "E");
    }

    navToQueryTab() {
        this.uiRouter.stateService.go('app.codemaintenance.exportclassification.exportclassificationquery');
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.codemaintenance.exportclassification.exportclassificationlist');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.exportclassification.exportclassificationformview');
    }
}
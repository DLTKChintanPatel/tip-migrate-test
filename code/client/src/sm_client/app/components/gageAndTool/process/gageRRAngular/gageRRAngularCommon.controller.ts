import DataService from "src/sm_client/app/common/dataservice/dataService";

import { UIRouter } from "@uirouter/core";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GageRRAngularDomain } from "./gageRRAngular.domain";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { DOMAIN_EVENT_TYPES } from "../../../common/enums-angular";
import { GageRRAnalysisObjDTO } from "src/sm_client/app/common/dataservice/dto/gageRRAnalysisObjDTO.model";
import angular from "angular";

export class GageRRAngularCommonController extends BaseComponentController {
    domain: GageRRAngularDomain;
    constructor(name: string, dataService: DataService, uiRouter: UIRouter, gageRRAngularDomain: GageRRAngularDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, gageRRAngularDomain, tipSharedService);
        this.domain = gageRRAngularDomain;
    }

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.uiRouter.stateService.go(tab.url);
        }
    }

    
    markChanged() {
        this.domain.dataChanged = true;
    }

    clearChanged() {
        this.domain.dataChanged = false;
    }

    setRecord ( record: GageRRAnalysisObjDTO, flag: string ) {
        // this.domain.modifiedCritRecord = null;
        this.domain.currentSelectedRecord = record;
        this.domain.originalRecord = angular.copy(this.domain.currentSelectedRecord);
        this.domain.recordCreationInProcess = false;
        this.clearChanged();
        // this.domain.headerDisable = false;
        switch (flag) {
            case "save":
                this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED');
                break;
            default:
                this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
                this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED');
                break;
        }
    }
}
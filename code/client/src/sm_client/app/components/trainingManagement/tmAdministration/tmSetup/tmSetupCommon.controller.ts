import DataService from "src/sm_client/app/common/dataservice/dataService";
import { UIRouter } from "@uirouter/core";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TmSetupDomain } from "./tmSetup.domain";
import { dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import lodash from "lodash";

export class TmSetupCommonController extends BaseComponentController {
    getGoingToState(): any {
        throw new Error('Method not implemented.');
    }
    getGoingToStateParams() {
        throw new Error('Method not implemented.');
    }
    domain: TmSetupDomain;

    constructor(name: string, dataService: DataService, uiRouter: UIRouter, tmSetupDomain: TmSetupDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, tmSetupDomain, tipSharedService);
        this.domain = tmSetupDomain;
    }

    detailedRevisionDate() {
        if (this.domain.currentSelectedRecord) {
            this.domain.currentSelectedRecord.revisionDateString = dateToFrmtDateDetailed(this.domain.currentSelectedRecord.revisionDate);
        }
    }

    navToValidationTab() {
        this.uiRouter.stateService.go('app.trainingmanagement.tmsetup.tmsetupvalidation');
    }

    dataChanged() {
        this.domain.dataChanged = true;
        this.domain.saveDataDisable = false;
        this.domain.recordNotEditing = false;
        this.domain.dispatchEvent("RECORD_EDITABLE");
    }

    validateNumberLen(field) {
        if (field == 'Escalation' && lodash.get(this, "domain.currentSelectedRecord.escOverdue", null)) {
            if (this.domain.currentSelectedRecord.escOverdue > 99999) {
                this.domain.currentSelectedRecord.escOverdue = 99999;
            } else if (this.domain.currentSelectedRecord.escOverdue < -99999) {
                this.domain.currentSelectedRecord.escOverdue = -99999;
            }
        }
        this.dataChanged();
    }
}
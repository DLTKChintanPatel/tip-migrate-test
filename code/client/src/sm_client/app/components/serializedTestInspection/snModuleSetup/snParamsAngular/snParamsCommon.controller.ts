import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SnParamsService } from "./snParams.service";
import { SnParamsDomain } from "./snParams.domain";
import { frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import BaseComponentController, { StateTransitionInfo } from "../../../baseComponent.controller";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";

export class SnParamsCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    domain: SnParamsDomain;
    snParamsService: SnParamsService;

    constructor(public name: string, domain: SnParamsDomain, public tipSharedService: TipSharedService,
            snParamsService: SnParamsService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
        this.domain = domain;
        this.snParamsService = snParamsService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    manageScreenAccess(): boolean {
        return this.isSnParamsModuleViewOnly();
    }

    checkGoingIsTotallyNewState(transitionInfo: StateTransitionInfo): boolean {
        let goingToState = transitionInfo.goingToState;
        if (!goingToState.includes("app.snparams")) {
            return true;
        }
        return false;
    }

    dataModified(): void {
        this.domain.saveDataDisable = false;
    }

    isSnParamsModuleViewOnly(): boolean {
        if (this.domain.snParams.snParamsPk != 0 && this.domain.saveDataDisable == true) {
            if (this.domain.accessType != "E") {
                this.domain.createNewDisable = false;
            }
            if (this.domain.accessType != "E" || this.domain.snParams.businessUnit != this.userData.businessUnit) {
                this.domain.screenIsViewOnly = true;
                this.domain.deleteDisable = true;
                this.domain.saveDataDisable = true;
                return true;
            } else {
                this.domain.deleteDisable = false;
                this.domain.saveDataDisable = true;
                this.domain.screenIsViewOnly = false;
                return false;
            }
        } else {
            this.domain.screenIsViewOnly = false;
            return false;
        }
    }

    showWarningMessage(msg: string): Promise<string> {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    formatDate(): void {
        this.domain.snParams.revisionDate = this.domain.snParams.revisionDate ? frmtDateToDate( this.domain.snParams.revisionDate ) : null;
    }

    isLanguageEdited(): boolean {
        return this.domain.localizationService && this.domain.localizationService.edited;
    }
}
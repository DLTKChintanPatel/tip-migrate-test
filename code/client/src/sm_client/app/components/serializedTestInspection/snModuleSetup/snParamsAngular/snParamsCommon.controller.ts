import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SnParamsService } from "./snParams.service";
import { ExtendedSnSetupDTO, SnParamsDomain } from "./snParams.domain";
import { frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import BaseComponentController, { StateTransitionInfo } from "../../../baseComponent.controller";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import lodash from "lodash";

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

    dataChanged(): void {
        this.domain.saveDataDisable = false;
        this.domain.dataChanged = true;
        this.domain.saveDataDisable = false;
        this.domain.recordNotEditing = false;
        this.domain.dispatchEvent('RECORD_EDITABLE');
    }

    isSnParamsModuleViewOnly(): boolean {
        if (this.domain.selectedListRow.snSetupPk != 0 && this.domain.saveDataDisable == true) {
            if (this.domain.accessType != "E") {
                this.domain.createNewDisable = false;
            }
            if (this.domain.accessType != "E" || this.domain.selectedListRow.businessUnit != this.userData.businessUnit) {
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

    formatDateForUi(record: ExtendedSnSetupDTO): void {
        record.revisionDateObject = record.revisionDate ? frmtDateToDate( record.revisionDate ) : null;
    }

    isLanguageEdited(): boolean {
        return this.domain.localizationService && this.domain.localizationService.edited;
    }

    setRecord ( record ) {
        this.domain.selectedListRow = record;
        this.domain.originalRecord = lodash.cloneDeep(this.domain.selectedListRow);
        this.resetFlags();
        this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED')
    }

    resetFlags() {
        this.domain.dataChanged = false;
        this.domain.saveDataDisable = true;
        this.domain.recordNotEditing = false;
    }
}
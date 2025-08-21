import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import BaseComponentController from "../../../baseComponent.controller";
import { RiWarningDomain } from "./riWarning.domain";

export class RiWarningCommonController extends BaseComponentController {
    constructor(name: string, navigationService: NavigationService, riWarningDomain: RiWarningDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, navigationService, riWarningDomain, tipSharedService);
    }

    showWarningMessage(message) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }
}
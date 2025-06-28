import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../../baseComponent.controller";
import { RiWarningDomain } from "./riWarning.domain";

export class RiWarningCommonController extends BaseComponentController {
    constructor(name: string, uiRouter: UIRouter, riWarningDomain: RiWarningDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, uiRouter, riWarningDomain, tipSharedService);
    }

    showWarningMessage(message) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }
}
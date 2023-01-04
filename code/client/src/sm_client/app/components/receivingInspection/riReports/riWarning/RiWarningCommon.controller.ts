import { UIRouter } from "@uirouter/core";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../../baseComponent.controller";
import { RiWarningDomain } from "./riWarning.domain";

export class RiWarningCommonController extends BaseComponentController {
    constructor(name: string, dataService: DataService, uiRouter: UIRouter, riWarningDomain: RiWarningDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, riWarningDomain, tipSharedService);
    }

    showWarningMessage(msgKey: string) {
        return this.showMessageBox(msgKey, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    showMessageBox(message: string, option) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), option);
    }
}
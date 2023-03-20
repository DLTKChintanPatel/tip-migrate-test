import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { MESSAGE_DIALOG_BOX } from "../../common/enums-angular";
import { MessageDialogBoxAngularService } from "../../messageDialogBoxAngular/messageDialogBoxAngular.service";
import { RiFaiDomain } from "./riFai.domain";


export class RiFaiCommonController extends BaseComponentController {
    domain: RiFaiDomain;
    messageDialogBoxService: MessageDialogBoxAngularService;

    constructor(name: string, public riFaiDomain: RiFaiDomain , tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, riFaiDomain, tipSharedService);
        this.domain = riFaiDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxAngularService;
    }

    showOkWarningMessage(message: string): Promise<string> {
        return this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
    }
}

import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { MessageDialogBoxAngularService } from "../../messageDialogBoxAngular/messageDialogBoxAngular.service";
import { TcmHostInventoryDomain } from "./tcmHostInventory.domain";

export class TcmHostInventoryCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxAngularService;
    constructor(name: string, public domain: TcmHostInventoryDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);

        this.messageDialogBoxService = tipSharedService.messageDialogBoxAngularService;
    }
}
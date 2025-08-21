import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { TcmHostInventoryDomain } from "./tcmHostInventory.domain";

export class TcmHostInventoryCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    constructor(name: string, public domain: TcmHostInventoryDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService);

        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }
}
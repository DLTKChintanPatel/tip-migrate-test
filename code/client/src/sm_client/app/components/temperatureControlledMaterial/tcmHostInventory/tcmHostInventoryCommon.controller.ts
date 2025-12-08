import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';
import BaseComponentController from "../../baseComponent.controller";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { TcmHostInventoryDomain } from "./tcmHostInventory.domain";

export class TcmHostInventoryCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    constructor(name: string, public domain: TcmHostInventoryDomain, tipSharedService: TipSharedService, protected router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);

        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }
}
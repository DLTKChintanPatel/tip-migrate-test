import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {FracasDomain} from './fracas.domain';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import {FracasService} from "./fracas.service";

export class FracasCommonController extends BaseComponentController {
    domain: FracasDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    fracasService: FracasService;
    constructor(angularDataService: AngularDataService, navigationService : NavigationService, fracasDomain: FracasDomain,
        messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService, router: Router) {

        super('fracas', angularDataService, navigationService, fracasDomain, tipSharedService, router);
        this.domain = fracasDomain;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmFracasIdentifier953", "NOT_AUTHORIZED");
        this.domain.viewOnly = this.userData?.menuAccessMap?.MDfrmFracasIdentifier953?.accessType != "E";
    }

    navToListTab() {
        this.navigate(['/app/codemaintenance/fracas/fracaslist']);
    }

    navToQueryTab() {
        this.navigate(['/app/codemaintenance/fracas/fracasquery']);
    }

    navToFormViewTab() {
        this.navigate(['/app/codemaintenance/fracas/fracasformview']);
    }
}

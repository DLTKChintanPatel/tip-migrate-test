
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';

import {UIRouter} from '@uirouter/angular';
import {FracasDomain} from './fracas.domain';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import {FracasService} from "./fracas.service";


export class FracasCommonController extends BaseComponentController {
    domain: FracasDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    fracasService: FracasService;
    constructor(name: string, angularDataService: AngularDataService, uiRouter : UIRouter, fracasDomain: FracasDomain,
               messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService) {
        super('fracas', angularDataService, uiRouter, fracasDomain, tipSharedService);

        this.domain = fracasDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmFracasIdentifier953", "NOT_AUTHORIZED");
        this.domain.viewOnly = this.userData?.menuAccessMap?.MDfrmFracasIdentifier953?.accessType != "E";
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.codemaintenance.fracas.fracaslist');
    }

    navToQueryTab() {
        this.uiRouter.stateService.go('app.codemaintenance.fracas.fracasquery');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.fracas.fracasformview');
    }
}

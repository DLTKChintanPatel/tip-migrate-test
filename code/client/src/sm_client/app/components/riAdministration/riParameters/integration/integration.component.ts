// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { IntegrationService } from './integration.service';
import {RiParametersDomain} from '../riParameters.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { RiParametersCommonController } from '../riParametersCommon.controller';


@Component({
	selector: 'ri-parameters-query',
	templateUrl: './integration.html'
  })
export class Integration extends RiParametersCommonController implements OnInit, OnDestroy {
    integrationService: IntegrationService;
    dataService: DataService;
    vari: any[];
    domain: RiParametersDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    checkBoxes: string[];
    

    constructor(integrationService: IntegrationService, 
            riParametersDomain: RiParametersDomain, tipSharedService: TipSharedService) {
        super("integration", integrationService, riParametersDomain, tipSharedService);
        
        this.integrationService = integrationService;
        this.dataService = tipSharedService.dataService;
        this.domain = riParametersDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.uiRouter = tipSharedService.uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.checkBoxes = [
            'usingNcTrace',
            'preventCompleteWoNc',
            'holdOpenInMrb',
            'allowNcWoMrb',
            'activatePurchOutbound',
            'enableConfigUpdate',
            'critInstToNc',
            'critInstHeaderToNc',
            'critRmrkToNc',
            'critRmrkHeaderToNc',
            'unknown',
            'reqArdOrNc',
            'ardNumAtTrace',
            'promptToAssociateInventory'
        ];
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

}

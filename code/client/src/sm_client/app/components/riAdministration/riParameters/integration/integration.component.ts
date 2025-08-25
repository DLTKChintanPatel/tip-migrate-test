// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { IntegrationService } from './integration.service';
import {RiParametersDomain} from '../riParameters.domain';
import { RiParametersCommonController } from '../riParametersCommon.controller';
import { RiParametersService } from '../riParameters.service';

@Component({
	selector: 'ri-parameters-integration',
	templateUrl: './integration.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],  })
export class Integration extends RiParametersCommonController implements OnInit, OnDestroy {
    integrationService: IntegrationService;
    angularDataService: AngularDataService;
    domain: RiParametersDomain;
    checkBoxes: string[];

    constructor(integrationService: IntegrationService, 
            riParametersDomain: RiParametersDomain, tipSharedService: TipSharedService,
            riParametersService: RiParametersService) {
        super("integration", riParametersService, riParametersDomain, tipSharedService);
        
        this.integrationService = integrationService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = riParametersDomain;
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

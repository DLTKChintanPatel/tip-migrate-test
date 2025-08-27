// LINT_TAG E0C02A0B9FB5AD1EFAF768576786FC3F096B018BD79EFFE02D4F02ECF20FB7EB
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { IpTypeParamsIntegrationService } from './ipTypeParamsIntegration.service';
import { IpTypeParamsService } from '../ipTypeParams.service';
import { IpTypeParamsDomain } from '../ipTypeParams.domain';
import { IpTypeParamsCommonController } from '../ipTypeParamsCommonController';

@Component({
	selector: 'ip-type-params-integration',
	templateUrl: './ipTypeParamsIntegration.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
  })
export class IpTypeParamsIntegration extends IpTypeParamsCommonController implements OnInit, OnDestroy {

    constructor(ipTypeParamsIntegrationService: IpTypeParamsIntegrationService, ipTypeParamsDomain: IpTypeParamsDomain, 
        ipTypeParamsService: IpTypeParamsService,  public tipSharedService: TipSharedService) {
        super("ipTypeParamsIntegration", ipTypeParamsService, ipTypeParamsDomain, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    cleanup(eventType, event) {
        return this.cleanupHandlerEvent(eventType, event) ;
    }
}

// LINT_TAG E0C02A0B9FB5AD1EFAF768576786FC3F096B018BD79EFFE02D4F02ECF20FB7EB
'use strict';
import { Component } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { IpTypeParamsIntegrationService } from './ipTypeParamsIntegration.service';
import { IpTypeParamsService } from '../ipTypeParams.service';
import { IpTypeParamsDomain } from '../ipTypeParams.domain';
import { IpTypeParamsCommonController } from '../ipTypeParamsCommonController';

@Component({
	selector: 'ip-type-params-integration',
	templateUrl: './ipTypeParamsIntegration.html'
  })
export class IpTypeParamsIntegration extends IpTypeParamsCommonController {

    constructor(ipTypeParamsIntegrationService: IpTypeParamsIntegrationService, ipTypeParamsDomain: IpTypeParamsDomain, 
        ipTypeParamsService: IpTypeParamsService,  public tipSharedService: TipSharedService) {
        super("ipTypeParamsIntegration", ipTypeParamsService, ipTypeParamsDomain, tipSharedService);
    }

    cleanup ( eventType, event ) {
        return this.cleanupHandlerEvent ( eventType, event ) ;
    }
}

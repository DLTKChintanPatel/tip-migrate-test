// LINT_TAG 7D3A0766FB98020A49EE36FED2969B89F93F4DD7E47142BC6DBD1E4380FF41DD
'use strict';
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { IpTypeParamsCodeUsageService } from './ipTypeParamsCodeUsage.service';
import { IpTypeParamsService } from '../ipTypeParams.service';
import { IpTypeParamsDomain } from '../ipTypeParams.domain';
import { IpTypeParamsCommonController } from '../ipTypeParamsCommonController';

@Component({
	selector: 'ip-type-params-code-usage',
	templateUrl: './ipTypeParamsCodeUsage.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
  })
export class IpTypeParamsCodeUsage extends IpTypeParamsCommonController implements OnInit, OnDestroy {

    constructor(ipTypeParamsCodeUsageService: IpTypeParamsCodeUsageService, ipTypeParamsDomain: IpTypeParamsDomain, 
        ipTypeParamsService: IpTypeParamsService,  public tipSharedService: TipSharedService) {
        super("ipTypeParamsCodeUsage", ipTypeParamsService, ipTypeParamsDomain, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.angularDataService.returnLanguage();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    cleanup ( eventType, event ) {
        return this.cleanupHandlerEvent ( eventType, event ) ;
    }
}


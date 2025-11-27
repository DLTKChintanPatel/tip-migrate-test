'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { IpTypeParamsValidationService } from './ipTypeParamsValidation.service';
import { IpTypeParamsService } from '../ipTypeParams.service';
import { IpTypeParamsDomain } from '../ipTypeParams.domain';
import { IpTypeParamsCommonController } from '../ipTypeParamsCommonController';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'ip-type-params-validation',
	templateUrl: './ipTypeParamsValidation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],
  })
export class IpTypeParamsValidation extends IpTypeParamsCommonController implements OnInit, OnDestroy {
    domain: IpTypeParamsDomain;

    constructor(ipTypeParamsValidationService: IpTypeParamsValidationService, ipTypeParamsDomain: IpTypeParamsDomain, 
        ipTypeParamsService: IpTypeParamsService,  public tipSharedService: TipSharedService, router: Router) {
        super("ipTypeParamsValidation", ipTypeParamsService, ipTypeParamsDomain, tipSharedService, router);
        this.domain = ipTypeParamsDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.setDefaultExtRecord();
        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.angularDataService.returnLanguage();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setDefaultExtRecord() {
        if (!this.domain.selectedListRow.ipTypeExt) {
            this.domain.selectedListRow.ipTypeExt = {
                'invokeTraceabilityControlIp': 'P'
            };
        }
        // Set default value for warnIpCantComplete dropdown
        if (!this.domain.selectedListRow.warnIpCantComplete) {
            this.domain.selectedListRow.warnIpCantComplete = 'P';
        }
    }

    cleanup ( eventType, event ) {
        return this.cleanupHandlerEvent ( eventType, event ) ;
    }

    dataChangedforPromptUserForComInpRev() {
        if(this.domain.selectedListRow.ipTypeExt.promptUserForComInpRev === 'F') {
            this.domain.selectedListRow.ipTypeExt.forceReversalComment = 'F';
        }
        this.dataChanged();
    }
}

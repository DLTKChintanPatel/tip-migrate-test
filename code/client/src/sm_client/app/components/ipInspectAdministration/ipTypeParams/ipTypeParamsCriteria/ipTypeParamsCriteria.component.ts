'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { IpTypeParamsCriteriaService } from './ipTypeParamsCriteria.service';
import { IpTypeParamsService } from '../ipTypeParams.service';
import { IpTypeParamsDomain } from '../ipTypeParams.domain';
import { IpTypeParamsCommonController } from '../ipTypeParamsCommonController';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'ip-type-params-criteria',
	templateUrl: './ipTypeParamsCriteria.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],    
  })
export class IpTypeParamsCriteria extends IpTypeParamsCommonController implements OnInit, OnDestroy {
    domain: IpTypeParamsDomain;
    specGrpOrdOptions: number[];
    pgrpGrpOrdOptions: number[];
    commGrpOrdOptions: number[];
    processGrpOrdOptions: number[];
    operationGrpOrdOptions: number[];

    constructor(ipTypeParamsCriteriaService: IpTypeParamsCriteriaService, ipTypeParamsDomain: IpTypeParamsDomain, 
        ipTypeParamsService: IpTypeParamsService,  public tipSharedService: TipSharedService, router: Router) {
        super("ipTypeParamsCriteria", ipTypeParamsService, ipTypeParamsDomain, tipSharedService, router);
        this.domain = ipTypeParamsDomain;
    }

    ngOnInit(): void {
        super.onInit();
        
        this.specGrpOrdOptions = [ 1, 2, 3, 4, 5 ];
        this.pgrpGrpOrdOptions = [ 1, 2, 3, 4, 5 ];
        this.commGrpOrdOptions = [ 1, 2, 3, 4, 5 ];
        this.processGrpOrdOptions = [ 1, 2, 3, 4, 5 ];
        this.operationGrpOrdOptions = [ 1, 2, 3, 4, 5 ];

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

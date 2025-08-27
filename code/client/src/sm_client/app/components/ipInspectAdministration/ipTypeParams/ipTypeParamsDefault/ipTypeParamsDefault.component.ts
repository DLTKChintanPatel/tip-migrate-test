// LINT_TAG DBF2F4A51E624D9658B5DAFFABF59873D22AD8CC30A63CA07463077202634747
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { IpTypeParamsDefaultService } from './ipTypeParamsDefault.service';
import { IpTypeParamsService } from '../ipTypeParams.service';
import { IpTypeParamsDomain } from '../ipTypeParams.domain';
import { IpTypeParamsCommonController } from '../ipTypeParamsCommonController';
import { BasicDropdownElement } from 'src/sm_client/app/types/tipBasicTypes';

@Component({
	selector: 'ip-type-params-default',
	templateUrl: './ipTypeParamsDefault.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
  })
export class IpTypeParamsDefault extends IpTypeParamsCommonController implements OnInit, OnDestroy {
    domain: IpTypeParamsDomain;
    defaultInspTypeArray: BasicDropdownElement[];

    constructor(ipTypeParamsDefaultService: IpTypeParamsDefaultService, ipTypeParamsDomain: IpTypeParamsDomain, 
        ipTypeParamsService: IpTypeParamsService,  public tipSharedService: TipSharedService) {
        super("ipTypeParamsDefault", ipTypeParamsService, ipTypeParamsDomain, tipSharedService);
        this.domain = ipTypeParamsDomain;
    }

    ngOnInit(): void {
        super.onInit();
        
        this.defaultInspTypeArray = [ {
            "id":   '',
            "name": ''
        }, {
            "id":   'L',
            "name": this.vari[0].INSP_LOT_BY_LOT
        }, {
            "id":   'F',
            "name": this.vari[0].INSP_FIRST_ARTICLE
        }, {
            "id":   'R',
            "name": this.vari[0].INSP_REWORK
        }, {
            "id":   'E',
            "name": this.vari[0].INSP_ENGINEERING
        } ];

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

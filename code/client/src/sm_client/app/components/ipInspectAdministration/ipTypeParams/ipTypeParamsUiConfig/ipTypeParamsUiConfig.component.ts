'use strict';

import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';
import { IpTypeParamsService } from '../ipTypeParams.service';
import { IpTypeParamsDomain } from '../ipTypeParams.domain';
import { IpTypeParamsCommonController } from '../ipTypeParamsCommonController';

@Component({
	selector: 'ip-type-params-ui-config',
    templateUrl: './ipTypeParamsUiConfig.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        LanguageOptionsComponent
    ],    
  })
export class IpTypeParamsUiConfig extends IpTypeParamsCommonController implements OnInit, OnDestroy {
    languageOptionClassName: string;
    constructor(ipTypeParamsService: IpTypeParamsService, ipTypeParamsDomain: IpTypeParamsDomain, 
            tipSharedService: TipSharedService, router: Router) {
        super("ipTypeParamsUiConfig", ipTypeParamsService, ipTypeParamsDomain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.languageOptionClassName = "pull-right form-inline";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}


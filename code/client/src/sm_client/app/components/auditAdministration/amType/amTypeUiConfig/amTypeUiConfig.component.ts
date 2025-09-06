import { RouterModule } from '@angular/router';
'use strict';
import { AmTypeDomain } from './../amType.domain';
import { AmTypeService } from './../amType.service';
import { AmTypeCommonController } from './../amTypeCommon.controller';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';

@Component({
	selector: 'am-type-ui-config',
    templateUrl: './amTypeUiConfig.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        LanguageOptionsComponent
    ]
})

export class AmTypeUiConfigComponent extends AmTypeCommonController implements OnInit, OnDestroy {
    languageOptionClassName: string;
    generalUiConfig: string;
    autoAssign: string;

    constructor(public domain: AmTypeDomain, public tipSharedService: TipSharedService, public amTypeService: AmTypeService, public navigationService: NavigationService, public router: Router) {
        super("amTypeUiConfig", domain, tipSharedService, amTypeService, navigationService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.languageOptionClassName = "pull-right form-inline";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}


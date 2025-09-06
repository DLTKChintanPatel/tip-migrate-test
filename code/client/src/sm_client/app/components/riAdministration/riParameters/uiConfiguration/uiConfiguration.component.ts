import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
'use strict';

import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RiParametersCommonController } from '../riParametersCommon.controller';
import { RiParametersDomain } from '../riParameters.domain';
import { RiParametersService } from '../riParameters.service';
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';

@Component({
	selector: 'ri-params-ui-config',
    templateUrl: './uiConfiguration.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        LanguageOptionsComponent
    ]})
export class UiConfiguration extends RiParametersCommonController implements OnInit, OnDestroy {
    languageOptionClassName: string;

    constructor(riParametersDomain: RiParametersDomain, tipSharedService: TipSharedService,
        riParametersService: RiParametersService, router: Router) {
        super("riParametersUiConfig", riParametersService, riParametersDomain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.languageOptionClassName = "pull-right form-inline";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}


import { RouterModule } from '@angular/router';// LINT_TAG 92A972EA90054F9746B956A6C331AF2028CC21ED48E7EB3E8D634AC576096310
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
        riParametersService: RiParametersService) {
        super("riParametersUiConfig", riParametersService, riParametersDomain, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.languageOptionClassName = "pull-right form-inline";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}


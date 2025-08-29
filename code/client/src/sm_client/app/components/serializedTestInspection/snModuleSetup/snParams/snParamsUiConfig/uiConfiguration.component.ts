import { RouterModule } from '@angular/router';// LINT_TAG 92A972EA90054F9746B956A6C331AF2028CC21ED48E7EB3E8D634AC576096310
'use strict';

import { Component, OnDestroy, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SnParamsDomain } from '../snParams.domain';
import { SnParamsService } from '../snParams.service';
import { SnParamsCommonController } from '../snParamsCommon.controller';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';

@Component({
	selector: 'sn-params-ui-config',
    templateUrl: './uiConfiguration.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        TipZoomMemoFormComponent,
        LanguageOptionsComponent
    ]})
export class UiConfiguration extends SnParamsCommonController implements OnInit, OnDestroy {
    languageOptionClassName: string;

    constructor(public domain: SnParamsDomain, tipSharedService: TipSharedService,
        snParamsService: SnParamsService) {
        super("snParamsUiConfig",  domain, tipSharedService, snParamsService);
    }

    ngOnInit(): void {
        super.onInit();
        this.languageOptionClassName = "pull-right form-inline";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}


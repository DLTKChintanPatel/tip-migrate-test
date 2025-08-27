import { RouterModule } from '@angular/router';// LINT_TAG 92A972EA90054F9746B956A6C331AF2028CC21ED48E7EB3E8D634AC576096310
'use strict';

import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';
import { ApqTypeService } from '../apqType.service';
import { ApqTypeDomain } from '../apqType.domain';
import ApqTypeCommonController from '../apqTypeCommonController';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
	selector: 'apq-type-ui-config',
    templateUrl: './uiConfig.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        TipZoomMemoFormComponent,
        LanguageOptionsComponent
    ],    
  })
export class ApqTypeUiConfig extends ApqTypeCommonController implements OnInit, OnDestroy {
    languageOptionClassName: string;
    constructor(apqTypeService: ApqTypeService, apqTypeDomain: ApqTypeDomain, 
            navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("apqTypeUiConfig", apqTypeService, apqTypeDomain, navigationService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.languageOptionClassName = "pull-right form-inline";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}


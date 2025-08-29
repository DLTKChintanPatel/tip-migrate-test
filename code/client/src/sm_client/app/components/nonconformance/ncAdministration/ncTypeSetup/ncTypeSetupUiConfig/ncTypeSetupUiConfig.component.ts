// LINT_TAG 92A972EA90054F9746B956A6C331AF2028CC21ED48E7EB3E8D634AC576096310
'use strict';

import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';
import { NcTypeSetupService } from '../ncTypeSetup.service';
import { NcTypeSetupDomain } from '../ncTypeSetup.domain';
import { NcTypeSetupCommonController } from '../ncTypeSetupCommonController';

@Component({
	selector: 'nc-type-setup-ui-config',
    templateUrl: './ncTypeSetupUiConfig.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        LanguageOptionsComponent
    ],    
  })
export class NcTypeSetupUiConfig extends NcTypeSetupCommonController implements OnInit, OnDestroy {
    languageOptionClassName: string;
    constructor(ncTypeSetupService: NcTypeSetupService, ncTypeSetupDomain: NcTypeSetupDomain, 
            tipSharedService: TipSharedService) {
        super("ncTypeSetupUiConfig", ncTypeSetupService, ncTypeSetupDomain, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.languageOptionClassName = "pull-right form-inline";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}


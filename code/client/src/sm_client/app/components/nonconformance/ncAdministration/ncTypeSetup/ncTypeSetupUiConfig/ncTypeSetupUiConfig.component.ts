'use strict';

import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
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
            tipSharedService: TipSharedService, protected router: Router) {
        super("ncTypeSetupUiConfig", ncTypeSetupService, ncTypeSetupDomain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.languageOptionClassName = "pull-right form-inline";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}


import { RouterModule } from '@angular/router';// LINT_TAG 92A972EA90054F9746B956A6C331AF2028CC21ED48E7EB3E8D634AC576096310
'use strict';

import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmTypeService } from '../dmType.service';
import { DmTypeDomain } from '../dmType.domain';
import { DmTypeCommonController } from '../dmTypeCommon.controller';
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';

@Component({
	selector: 'nc-type-setup-ui-config',
    templateUrl: './dmTypeUiConfig.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        LanguageOptionsComponent
    ],  })
export class DmTypeUiConfig extends DmTypeCommonController implements OnInit, OnDestroy {
    
    constructor(dmTypeService: DmTypeService, dmTypeDomain: DmTypeDomain, 
            tipSharedService: TipSharedService) {
        super("dmTypeUiConfig", dmTypeDomain, tipSharedService, dmTypeService);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}


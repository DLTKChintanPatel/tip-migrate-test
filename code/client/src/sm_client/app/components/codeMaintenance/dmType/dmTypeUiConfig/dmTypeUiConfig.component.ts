import { RouterModule } from '@angular/router';
'use strict';

import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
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
            tipSharedService: TipSharedService, router: Router) {
        super("dmTypeUiConfig", dmTypeDomain, tipSharedService, dmTypeService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}


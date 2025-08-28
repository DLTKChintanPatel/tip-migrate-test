// LINT_TAG 92A972EA90054F9746B956A6C331AF2028CC21ED48E7EB3E8D634AC576096310
'use strict';

import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CaTypeDomain } from '../caType.domain';
import { CaTypeService } from '../caType.service';
import CaTypeCommonController from '../caTypeCommonController';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';

@Component({
	selector: 'ca-type-ui-config',
    templateUrl: './caTypeUiConfig.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        LanguageOptionsComponent
    ],    
  })
export class CaTypeUiConfig extends CaTypeCommonController implements OnInit, OnDestroy {
    languageOptionClassName: string;
    constructor(caTypeService: CaTypeService, caTypeDomain: CaTypeDomain, 
            navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("caTypeUiConfig", caTypeService, caTypeDomain, navigationService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.languageOptionClassName = "pull-right form-inline";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

export class caTypeUiConfigCaClosureModule {}

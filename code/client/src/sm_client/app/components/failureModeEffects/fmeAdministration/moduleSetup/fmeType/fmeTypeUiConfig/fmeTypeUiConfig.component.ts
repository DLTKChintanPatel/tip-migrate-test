import { Router, RouterModule } from '@angular/router';
'use strict';
import { FmeTypeDomain } from './../fmeType.domain';
import { FmeTypeService } from './../fmeType.service';
import { FmeTypeCommonController } from './../fmeTypeCommon.controller';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';
import { FmeTypeUiConfigFmeIdentificationModule } from './fmeTypeUiConfigFmeIdentification/fmeTypeUiConfigFmeIdentification.module';
import { FmeTypeUiConfigFmeClosureModule } from './fmeTypeUiConfigFmeClosure/fmeTypeUiConfigFmeClosure.module';
import { FmeTypeUiConfigFmeProcessingModule } from './fmeTypeUiConfigFmeProcessing/fmeTypeUiConfigFmeProcessing.module';

@Component({
	selector: 'fme-type-ui-config',
    templateUrl: './fmeTypeUiConfig.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        LanguageOptionsComponent,
        FmeTypeUiConfigFmeIdentificationModule,
        FmeTypeUiConfigFmeClosureModule,
        FmeTypeUiConfigFmeProcessingModule,
    ]
})

export class FmeTypeUiConfigComponent extends FmeTypeCommonController implements OnInit, OnDestroy {
    languageOptionClassName: string;
    generalUiConfig: string;
    autoAssign: string;

    constructor(public domain: FmeTypeDomain, public tipSharedService: TipSharedService, public fmeTypeService: FmeTypeService, router: Router) {
        super("fmeTypeUiConfig", domain, tipSharedService, fmeTypeService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.languageOptionClassName = "pull-right form-inline";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

import { RouterModule, Router } from '@angular/router';
'use strict';
import { GtTypeDomain } from './../gtType.domain';
import { GtTypeService } from './../gtType.service';
import { GtTypeCommonController } from './../gtTypeCommon.controller';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';

@Component({
	selector: 'gt-type-ui-config',
    templateUrl: './gtTypeUiConfig.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        LanguageOptionsComponent
    ]
})

export class GtTypeUiConfigComponent extends GtTypeCommonController implements OnInit, OnDestroy {
    languageOptionClassName: string;
    generalUiConfig: string;

    constructor(public domain: GtTypeDomain, public tipSharedService: TipSharedService, public gtTypeService: GtTypeService, router: Router) {
        super("gtTypeUiConfig", domain, tipSharedService, gtTypeService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.languageOptionClassName = "pull-right form-inline";
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}


'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ChTypeDomain } from '../../chType.domain';
import { ChTypeService } from '../../chType.service';
import { ChTypeCommonController } from '../../chTypeCommon.controller';
import { ChCodeUsageService } from '../chCodeUsage.service';
import { ChGeneralCodeUsageService } from './chGeneralCodeUsage.service';

@Component({
    selector: 'ch-general-code-usage',
    templateUrl: './chGeneralCodeUsage.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule
    ],    
})
export class ChGeneralCodeUsageComponent extends ChTypeCommonController implements OnInit, OnDestroy {
    constructor(public chGeneralCodeUsageService: ChGeneralCodeUsageService, public domain: ChTypeDomain, public chCodeUsageService: ChCodeUsageService, public chTypeService: ChTypeService, public tipSharedService: TipSharedService, router: Router) {
        super("chGeneralCodeUsage", domain, tipSharedService, router);
    }
    ngOnInit(): void {
        super.onInit();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
}

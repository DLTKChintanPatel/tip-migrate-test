// LINT_TAG 151913F95189E92F595912D062CF9EFDDBE59E26582882AC1ED79EA25EEA67D4
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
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
        DxCheckBoxModule,        FormsModule
    ],    
})
export class ChGeneralCodeUsageComponent extends ChTypeCommonController implements OnInit, OnDestroy {
    constructor(public chGeneralCodeUsageService: ChGeneralCodeUsageService, public domain: ChTypeDomain, public chCodeUsageService: ChCodeUsageService, public chTypeService: ChTypeService, public tipSharedService: TipSharedService) {
        super("chGeneralCodeUsage", domain, tipSharedService);
    }
    ngOnInit(): void {
        super.onInit();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
}

// LINT_TAG 151913F95189E92F595912D062CF9EFDDBE59E26582882AC1ED79EA25EEA67D4
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ChTypeDomain } from '../../chType.domain';
import { ChTypeService } from '../../chType.service';
import { chTypeCommonController } from '../../chTypeCommon.controller';
import { ChCodeUsageService } from '../chCodeUsage.service';
import { ChGeneralCodeUsageService } from './chGeneralCodeUsage.service';

@Component({
    selector: 'ch-general-code-usage',
    templateUrl: './chGeneralCodeUsage.html'
})
export class ChGeneralCodeUsageComponent extends chTypeCommonController implements OnInit, OnDestroy {
    chGeneralCodeUsageService: ChGeneralCodeUsageService;
    chCodeUsageService: ChCodeUsageService;
    chTypeService: ChTypeService;
    domain: ChTypeDomain;
    constructor(chGeneralCodeUsageService: ChGeneralCodeUsageService, chTypeDomain: ChTypeDomain, chCodeUsageService: ChCodeUsageService, chTypeService: ChTypeService, tipSharedService: TipSharedService) {
        super("chGeneralCodeUsage", chTypeDomain, tipSharedService);
        this.chGeneralCodeUsageService = chGeneralCodeUsageService;
        this.chCodeUsageService = chCodeUsageService;
        this.chTypeService = chTypeService;
        this.domain = chTypeDomain;
    }
    ngOnInit(): void {
        super.onInit();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
}

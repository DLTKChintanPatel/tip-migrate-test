// LINT_TAG B52B7CFFF7DD06FBAF3553A0CC9022C3E29FBCD6A1BE9D0A12F22414D8DAE364
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ChTypeDomain } from '../../chType.domain';
import { ChTypeService } from '../../chType.service';
import { chTypeCommonController } from '../../chTypeCommon.controller';
import { ChCodeUsageService } from '../chCodeUsage.service';
import { ChForceCodeUsageService } from './chForceCodeUsage.service';

@Component({
    selector: 'ch-force-code-usage',
    templateUrl: './chForceCodeUsage.html'
})
export class ChForceCodeUsageComponent extends chTypeCommonController implements OnInit, OnDestroy {
    chForceCodeUsageService: ChForceCodeUsageService;
    chCodeUsageService: ChCodeUsageService;
    chTypeService: ChTypeService;
    domain: ChTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    constructor(chForceCodeUsageService: ChForceCodeUsageService, chTypeDomain: ChTypeDomain, chCodeUsageService: ChCodeUsageService, chTypeService: ChTypeService, tipSharedService: TipSharedService) {
        super("chForceCodeUsage", chTypeDomain, tipSharedService);
        this.chForceCodeUsageService = chForceCodeUsageService;
        this.chForceCodeUsageService = chForceCodeUsageService;
        this.chCodeUsageService = chCodeUsageService;
        this.chTypeService = chTypeService;
        this.domain = chTypeDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }
    ngOnInit(): void {
        super.onInit();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
}

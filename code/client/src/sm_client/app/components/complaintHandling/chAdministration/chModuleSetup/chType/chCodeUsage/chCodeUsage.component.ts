// LINT_TAG 5D77EEEDACE00682869188BEDC81CFE565E45669AE4F883E578472759EB7CBC7
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ChTypeDomain } from '../chType.domain';
import { ChTypeService } from '../chType.service';
import { chTypeCommonController } from '../chTypeCommon.controller';
import { ChCodeUsageService } from './chCodeUsage.service';

@Component({
    selector: 'ch-code-usage',
    templateUrl: './chCodeUsage.html'
})
export class ChCodeUsageComponent extends chTypeCommonController implements OnInit, OnDestroy {
    chCodeUsageService: ChCodeUsageService;
    domain: ChTypeDomain;
    chTypeService: ChTypeService;
    messageDialogBoxService: MessageDialogBoxService;
    constructor(chCodeUsageService: ChCodeUsageService, chTypeDomain: ChTypeDomain, chTypeService: ChTypeService, tipSharedService: TipSharedService) {
        super("chCodeUsage", chTypeDomain, tipSharedService);
        this.chCodeUsageService = chCodeUsageService;
        this.domain = chTypeDomain;
        this.chTypeService = chTypeService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }
    ngOnInit(): void {
        super.onInit();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
}

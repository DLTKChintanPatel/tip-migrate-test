// LINT_TAG 5D77EEEDACE00682869188BEDC81CFE565E45669AE4F883E578472759EB7CBC7
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ChTypeDomain } from '../chType.domain';
import { ChTypeService } from '../chType.service';
import { ChTypeCommonController } from '../chTypeCommon.controller';
import { ChCodeUsageService } from './chCodeUsage.service';

@Component({
    selector: 'ch-code-usage',
    templateUrl: './chCodeUsage.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class ChCodeUsageComponent extends ChTypeCommonController implements OnInit, OnDestroy {
    messageDialogBoxService: MessageDialogBoxService;
    constructor(public chCodeUsageService: ChCodeUsageService, public domain: ChTypeDomain, public chTypeService: ChTypeService, public tipSharedService: TipSharedService) {
        super("chCodeUsage", domain, tipSharedService);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }
    ngOnInit(): void {
        super.onInit();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
}

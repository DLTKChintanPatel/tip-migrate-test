'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ChTypeDomain } from '../chType.domain';
import { ChTypeService } from '../chType.service';
import { ChTypeCommonController } from '../chTypeCommon.controller';
import { ChCodeUsageService } from './chCodeUsage.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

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
    constructor(public chCodeUsageService: ChCodeUsageService, public domain: ChTypeDomain, public chTypeService: ChTypeService, 
        public tipSharedService: TipSharedService, public navigationService: NavigationService, router: Router) {
        super("chCodeUsage", domain, tipSharedService, router);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }
    ngOnInit(): void {
        super.onInit();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
}

// LINT_TAG B52B7CFFF7DD06FBAF3553A0CC9022C3E29FBCD6A1BE9D0A12F22414D8DAE364
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ChTypeDomain } from '../../chType.domain';
import { ChTypeService } from '../../chType.service';
import { ChTypeCommonController } from '../../chTypeCommon.controller';
import { ChCodeUsageService } from '../chCodeUsage.service';
import { ChForceCodeUsageService } from './chForceCodeUsage.service';

@Component({
    selector: 'ch-force-code-usage',
    templateUrl: './chForceCodeUsage.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ],    
})
export class ChForceCodeUsageComponent extends ChTypeCommonController implements OnInit, OnDestroy {
    messageDialogBoxService: MessageDialogBoxService;
    constructor(public chForceCodeUsageService: ChForceCodeUsageService, public domain: ChTypeDomain, public chCodeUsageService: ChCodeUsageService, public chTypeService: ChTypeService, public tipSharedService: TipSharedService) {
        super("chForceCodeUsage", domain, tipSharedService);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }
    ngOnInit(): void {
        super.onInit();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
}

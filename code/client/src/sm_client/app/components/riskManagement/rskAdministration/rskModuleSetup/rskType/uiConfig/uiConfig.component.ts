import { RouterModule } from '@angular/router';'use strict';
import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { RskTypeDomain } from "../rskType.domain";
import { RskTypeService } from "../rskType.svc";
import { RskTypeCommonController } from "../rskTypeCommon.controller";
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';

@Component({
    selector: 'rsk-type-ui-config',
	templateUrl: './uiConfig.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        TipZoomMemoFormComponent,
        LanguageOptionsComponent
    ],    
})
export class RskTypeUiConfigComponent extends RskTypeCommonController implements OnInit, OnDestroy {

    constructor(domain: RskTypeDomain, rskTypeService: RskTypeService, tipSharedService: TipSharedService) {
        super("rskTypeUiConfig", domain, rskTypeService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export

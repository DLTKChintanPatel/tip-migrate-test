// LINT_TAG ADBD558B73B14BA184E09B3321C85EF7EB89F70426DF0013C9655406BA3E085D
'use strict';
import { RouterModule } from '@angular/router';
import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CmTypeDomain } from "../cmType.domain";
import { CmTypeService } from "../cmType.svc";
import { CmTypeCommonController } from "../cmTypeCommon.controller";
import { CmTypeIntegrationService } from "./cmTypeIntegration.svc";

@Component({
    selector: 'cm-type-integration',
	templateUrl: './cmTypeIntegration.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class CmTypeIntegrationComponent extends CmTypeCommonController implements OnInit, OnDestroy {
    
    constructor(public cmTypeIntegrationService: CmTypeIntegrationService, cmTypeDomain: CmTypeDomain, cmTypeService: CmTypeService, tipSharedService: TipSharedService) {
        super("cmTypeIntegration", cmTypeDomain, cmTypeService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

'use strict';
import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CmTypeDomain } from "../../cmType.domain";
import { CmTypeService } from "../../cmType.svc";
import { CmTypeCommonController } from "../../cmTypeCommon.controller";
import { CmTypeIntegrationIntegrationService } from "./cmTypeIntegrationIntegration.svc";
import { TipTrueFalseValueDirective } from "src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive";

@Component({
    selector: 'cm-type-integration-integration',
	templateUrl: './cmTypeIntegrationIntegration.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrueFalseValueDirective
    ],    
})
export class CmTypeIntegrationIntegrationComponent extends CmTypeCommonController implements OnInit, OnDestroy {
    
    constructor(public cmTypeIntegrationIntegrationService: CmTypeIntegrationIntegrationService, cmTypeDomain: CmTypeDomain, cmTypeService: CmTypeService, tipSharedService: TipSharedService, router: Router) {
        super("cmTypeIntegrationIntegration", cmTypeDomain, cmTypeService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

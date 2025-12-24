'use strict';
import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CmTypeDomain } from "../../cmType.domain";
import { CmTypeService } from "../../cmType.svc";
import { CmTypeCommonController } from "../../cmTypeCommon.controller";
import { CmTypeModuleIntegrationService } from "./cmTypeModuleIntegration.svc";

@Component({
    selector: 'cm-type-integration-module',
	templateUrl: './cmTypeModuleIntegration.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
})
export class CmTypeModuleIntegrationComponent extends CmTypeCommonController implements OnInit, OnDestroy {

    constructor(public cmTypeModuleIntegrationService: CmTypeModuleIntegrationService, cmTypeDomain: CmTypeDomain, cmTypeService: CmTypeService, tipSharedService: TipSharedService, router: Router) {
        super("cmTypeModuleIntegration", cmTypeDomain, cmTypeService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

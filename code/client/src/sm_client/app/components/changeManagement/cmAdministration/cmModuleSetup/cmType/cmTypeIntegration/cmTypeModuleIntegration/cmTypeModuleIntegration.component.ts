// LINT_TAG 8BFCC3DC9E95246BE3D6F904EFD0B56CE499384F23E15159EE7A7C4E739A542B
'use strict';
import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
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

    constructor(public cmTypeModuleIntegrationService: CmTypeModuleIntegrationService, cmTypeDomain: CmTypeDomain, cmTypeService: CmTypeService, tipSharedService: TipSharedService) {
        super("cmTypeModuleIntegration", cmTypeDomain, cmTypeService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

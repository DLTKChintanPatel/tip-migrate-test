// LINT_TAG ADBD558B73B14BA184E09B3321C85EF7EB89F70426DF0013C9655406BA3E085D
'use strict';
import { Component, OnInit, OnDestroy } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CmTypeDomain } from "../cmType.domain";
import { CmTypeService } from "../cmType.svc";
import { CmTypeCommonController } from "../cmTypeCommon.controller";
import { CmTypeIntegrationService } from "./cmTypeIntegration.svc";

@Component({
    selector: 'cm-type-integration-integration',
	templateUrl: './cmTypeIntegration.html'
})
export class CmTypeIntegrationComponent extends CmTypeCommonController implements OnInit, OnDestroy {
    cmTypeIntegrationService: CmTypeIntegrationService;
    
    constructor(cmTypeIntegrationService: CmTypeIntegrationService, cmTypeDomain: CmTypeDomain, cmTypeService: CmTypeService, tipSharedService: TipSharedService) {
        super("cmTypeIntegration", cmTypeDomain, cmTypeService, tipSharedService);
        this.cmTypeIntegrationService = cmTypeIntegrationService;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

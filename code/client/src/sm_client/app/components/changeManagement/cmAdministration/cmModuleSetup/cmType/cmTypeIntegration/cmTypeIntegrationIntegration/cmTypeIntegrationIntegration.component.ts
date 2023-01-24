// LINT_TAG C4E5FEFAD1C8BF3EE3325FE05CE55591A9F35EE240A00214022D7491819416EC
'use strict';
import { Component, OnInit, OnDestroy } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CmTypeDomain } from "../../cmType.domain";
import { CmTypeService } from "../../cmType.svc";
import { CmTypeCommonController } from "../../cmTypeCommon.controller";
import { CmTypeIntegrationIntegrationService } from "./cmTypeIntegrationIntegration.svc";

@Component({
    selector: 'cm-type-integration-integration',
	templateUrl: './cmTypeIntegrationIntegration.html'
})
export class CmTypeIntegrationIntegrationComponent extends CmTypeCommonController implements OnInit, OnDestroy {
    cmTypeIntegrationIntegrationService: CmTypeIntegrationIntegrationService;
    
    constructor(cmTypeIntegrationIntegrationService: CmTypeIntegrationIntegrationService, cmTypeDomain: CmTypeDomain, cmTypeService: CmTypeService, tipSharedService: TipSharedService) {
        super("cmTypeIntegrationIntegration", cmTypeDomain, cmTypeService, tipSharedService);
        this.cmTypeIntegrationIntegrationService = cmTypeIntegrationIntegrationService;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

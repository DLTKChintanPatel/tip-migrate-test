// LINT_TAG 14340BAFB82CC30A79186C54F5F4C73BD3DEBA592E4137509C1C924389B6D9E0
'use strict';
import { OnInit, OnDestroy, Component } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CmTypeDomain } from "../cmType.domain";
import { CmTypeService } from "../cmType.svc";
import { CmTypeCommonController } from "../cmTypeCommon.controller";
import { CmTypeValidationService } from "./cmTypeValidation.svc";

@Component({
    selector: 'cm-type-validation',
	templateUrl: './cmTypeValidation.html'
})
export class CmTypeValidationComponent extends CmTypeCommonController implements OnInit, OnDestroy {

    constructor(public cmTypeValidationService: CmTypeValidationService, cmTypeDomain: CmTypeDomain, cmTypeService: CmTypeService, tipSharedService: TipSharedService) {
        super("cmTypeValidation", cmTypeDomain, cmTypeService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.cmStyle != "documentManagementChangeRequest") {
            this.domain.dmNumberReadOnly = true;
            this.domain.currentSelectedRecord.reqDmNumber = 'F';
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}


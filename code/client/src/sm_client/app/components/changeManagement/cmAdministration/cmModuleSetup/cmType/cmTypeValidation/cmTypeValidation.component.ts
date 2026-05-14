'use strict';
import { OnInit, OnDestroy, Component } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CmTypeDomain } from "../cmType.domain";
import { CmTypeService } from "../cmType.svc";
import { CmTypeCommonController } from "../cmTypeCommon.controller";
import { CmTypeValidationService } from "./cmTypeValidation.svc";
import { Router } from '@angular/router';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
    selector: 'cm-type-validation',
	templateUrl: './cmTypeValidation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrueFalseValueDirective
    ],
})
export class CmTypeValidationComponent extends CmTypeCommonController implements OnInit, OnDestroy {

    constructor(public cmTypeValidationService: CmTypeValidationService, cmTypeDomain: CmTypeDomain, cmTypeService: CmTypeService, tipSharedService: TipSharedService, router: Router) {
        super("cmTypeValidation", cmTypeDomain, cmTypeService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.cmStyle != "documentManagementChangeRequest") {
            this.domain.dmNumberReadOnly = true;
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}


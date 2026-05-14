'use strict';
import { OnInit, OnDestroy, Component } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CmTypeDomain } from "../cmType.domain";
import { CmTypeService } from "../cmType.svc";
import { CmTypeCommonController } from '../cmTypeCommon.controller';
import { CmTypeVoidRevisionReassignService } from "./cmTypeVoidRevisionReassign.svc";
import { Router } from '@angular/router';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
    selector: 'cm-type-void-revision-reassign',
	templateUrl: './cmTypeVoidRevisionReassign.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrueFalseValueDirective
    ],
})
export class CmTypeVoidRevisionReassignComponent extends CmTypeCommonController implements OnInit, OnDestroy {
    
    constructor(public cmTypeVoidRevisionReassignService: CmTypeVoidRevisionReassignService, cmTypeDomain: CmTypeDomain, cmTypeService: CmTypeService, tipSharedService: TipSharedService, router: Router) {
        super("cmTypeVoidRevisionReassign", cmTypeDomain, cmTypeService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    rvrsCmntPrmptValueModified(): void {
        this.domain.currentSelectedRecord.forceReverseComment = "F";
        this.dataModified();
    }

    reasCmntPrmptValueModified(): void {
        this.domain.currentSelectedRecord.forceReassignComment = "F";
        this.dataModified();
    }
}

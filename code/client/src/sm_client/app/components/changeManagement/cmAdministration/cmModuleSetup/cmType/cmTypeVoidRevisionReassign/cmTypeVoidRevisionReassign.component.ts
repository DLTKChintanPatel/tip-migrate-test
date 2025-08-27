// LINT_TAG 620D5128532333672CEA0B1E01C7185F35B056891ECB86111811B187AE0F5DD6
'use strict';
import { OnInit, OnDestroy, Component } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CmTypeDomain } from "../cmType.domain";
import { CmTypeService } from "../cmType.svc";
import { CmTypeCommonController } from '../cmTypeCommon.controller';
import { CmTypeVoidRevisionReassignService } from "./cmTypeVoidRevisionReassign.svc";

@Component({
    selector: 'cm-type-void-revision-reassign',
	templateUrl: './cmTypeVoidRevisionReassign.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
})
export class CmTypeVoidRevisionReassignComponent extends CmTypeCommonController implements OnInit, OnDestroy {
    
    constructor(public cmTypeVoidRevisionReassignService: CmTypeVoidRevisionReassignService, cmTypeDomain: CmTypeDomain, cmTypeService: CmTypeService, tipSharedService: TipSharedService) {
        super("cmTypeVoidRevisionReassign", cmTypeDomain, cmTypeService, tipSharedService);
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

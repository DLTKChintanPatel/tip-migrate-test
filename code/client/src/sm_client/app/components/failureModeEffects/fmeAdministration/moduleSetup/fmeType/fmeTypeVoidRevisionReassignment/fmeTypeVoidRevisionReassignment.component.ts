'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { FmeTypeService } from './../fmeType.service';
import { FmeTypeDomain } from './../fmeType.domain';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FmeTypeCommonController } from './../fmeTypeCommon.controller';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@Component({
    selector: 'fme-type-void-revision-reassignment',
    templateUrl: './fmeTypeVoidRevisionReassignment.html' ,
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class FmeTypeVoidRevisionReassignmentComponent extends FmeTypeCommonController implements OnInit, OnDestroy {

    constructor(public domain: FmeTypeDomain, public tipSharedService: TipSharedService, public fmeTypeService: FmeTypeService, router: Router) {
        super("fmeTypeVoidRevisionReassignment", domain, tipSharedService, fmeTypeService, router);
    }
    
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    rvrsCmntPrmptValueModified(): void {
        this.domain.currentSelectedRecord.forceReverseComment = false;
        this.dataModified();
    }

	reasCmntPrmptValueModified() {
		this.domain.currentSelectedRecord.forceReassignComment = false;
		this.dataModified();
	}
}// Missing CommonModule export

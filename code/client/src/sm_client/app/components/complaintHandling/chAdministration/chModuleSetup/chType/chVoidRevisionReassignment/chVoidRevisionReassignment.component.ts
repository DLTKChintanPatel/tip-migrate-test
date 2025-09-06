'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ChTypeDomain } from '../chType.domain';
import { ChTypeService } from '../chType.service';
import { ChTypeCommonController } from '../chTypeCommon.controller';
import { ChVoidRevisionReassignmentService } from './chVoidRevisionReassignment.service';

@Component({
    selector: 'ch-void-revision-reassignment',
    templateUrl: './chVoidRevisionReassignment.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule
    ],    
})
export class ChVoidRevisionReassignmentComponent extends ChTypeCommonController implements OnInit, OnDestroy {
    constructor(public chVoidRevisionReassignmentService: ChVoidRevisionReassignmentService, public domain: ChTypeDomain, public chTypeService: ChTypeService, public tipSharedService: TipSharedService, router: Router) {
        super("chVoidRevisionReassignment", domain, tipSharedService, router);
    }
    ngOnInit(): void {
        super.onInit();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    rvrsCmntPrmptValueModified(): void {
        this.domain.currentSelectedRecord.forceReverseCommentValue = false;
        this.dataModified();
    }

	reasCmntPrmptValueModified() {
		this.domain.currentSelectedRecord.forceReassignCommentValue = false;
		this.dataModified();
	}
}

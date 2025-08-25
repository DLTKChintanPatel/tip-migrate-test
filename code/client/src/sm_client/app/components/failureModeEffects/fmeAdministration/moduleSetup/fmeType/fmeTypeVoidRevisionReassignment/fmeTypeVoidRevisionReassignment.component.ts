'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { FmeTypeService } from './../fmeType.service';
import { FmeTypeDomain } from './../fmeType.domain';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import { FmeTypeCommonController } from './../fmeTypeCommon.controller';

@Component({
    selector: 'fme-type-void-revision-reassignment',
    templateUrl: './fmeTypeVoidRevisionReassignment.html' ,
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],})
export class FmeTypeVoidRevisionReassignmentComponent extends FmeTypeCommonController implements OnInit, OnDestroy {

    constructor(public domain: FmeTypeDomain, public tipSharedService: TipSharedService, public fmeTypeService: FmeTypeService) {
        super("fmeTypeVoidRevisionReassignment", domain, tipSharedService, fmeTypeService);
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

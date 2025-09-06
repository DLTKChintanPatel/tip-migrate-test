'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import CaTypeCommonController from '../caTypeCommonController';
import { CaTypeService } from '../caType.service';
import { CaTypeDomain } from '../caType.domain';
import { CaTypeVoidRevisionReassignmentService } from './voidRevisionReassignment.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
@Component({
	selector: 'void-revision-reassignment',
	templateUrl: './voidrevisionreassignment.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
})
export class CaTypeVoidRevisionReassignment extends CaTypeCommonController implements OnInit, OnDestroy {
	caTypeVoidRevisionReassignmentService: CaTypeVoidRevisionReassignmentService;
	caTypeService: CaTypeService;
	domain: CaTypeDomain;
	angularDataService: AngularDataService;
	nmpOptions: any[];
	vari: any;

	constructor(caTypeVoidRevisionReassignmentService: CaTypeVoidRevisionReassignmentService,
		caTypeDomain: CaTypeDomain, caTypeService: CaTypeService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
		super("voidRevisionReassignment", caTypeService, caTypeDomain, navigationService, tipSharedService, router);
		this.caTypeVoidRevisionReassignmentService = caTypeVoidRevisionReassignmentService;
		this.angularDataService = tipSharedService.angularDataService;
		this.domain = caTypeDomain;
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

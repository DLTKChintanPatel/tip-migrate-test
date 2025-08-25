// LINT_TAG 746DE9B7F96386888D0190C95BB44D8C01E604A5249C9CC58F1B39600114B634
'use strict';

import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ApqTypeVoidRevisionReassignmentService } from './apqTypeVoidRevisionReassignment.service';
import { ApqTypeService } from '../apqType.service';
import { ApqTypeDomain } from '../apqType.domain';
import ApqTypeCommonController from '../apqTypeCommonController';

@Component({
	selector: 'apq-type-void-revision-reassignment',
	templateUrl: './apqTypeVoidRevisionReassignment.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
  })
export class ApqTypeVoidRevisionReassignment extends ApqTypeCommonController implements OnInit, OnDestroy {
    apqTypeVoidRevisionReassignmentService: ApqTypeVoidRevisionReassignmentService;
    apqTypeService: ApqTypeService;
    domain: ApqTypeDomain;

    constructor(apqTypeVoidRevisionReassignmentService: ApqTypeVoidRevisionReassignmentService, 
        apqTypeDomain: ApqTypeDomain, apqTypeService: ApqTypeService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("apqTypeVoidRevisionReassignment", apqTypeService, apqTypeDomain, navigationService, tipSharedService);
        this.apqTypeVoidRevisionReassignmentService = apqTypeVoidRevisionReassignmentService;
        this.domain = apqTypeDomain;
        
    }
    
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    reasCmntPrmptValueModified() {
        this.domain.currentSelectedRecord.forceReassignComment = "F";
        this.dataModified();
    }

    rvrsCmntPrmptValueModified(): void {
        this.domain.currentSelectedRecord.forceReverseComment = "F";
        this.dataModified();
    }
}

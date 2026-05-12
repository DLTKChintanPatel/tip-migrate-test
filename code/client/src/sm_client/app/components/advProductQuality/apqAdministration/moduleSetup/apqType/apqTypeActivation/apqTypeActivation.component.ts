'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ApqTypeActivationService } from './apqTypeActivation.service';
import { ApqTypeService } from '../apqType.service';
import { ApqTypeDomain } from '../apqType.domain';
import ApqTypeCommonController from '../apqTypeCommonController';

@Component({
	selector: 'apq-type-activation',
	templateUrl: './apqTypeActivation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrueFalseValueDirective
    ],
  })
export class ApqTypeActivation extends ApqTypeCommonController implements OnInit, OnDestroy {
    apqTypeActivationService: ApqTypeActivationService;
    apqTypeService: ApqTypeService;
    domain: ApqTypeDomain;
    angularDataService: AngularDataService;

    constructor(apqTypeActivationService: ApqTypeActivationService, 
        apqTypeDomain: ApqTypeDomain, apqTypeService: ApqTypeService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("apqTypeActivation", apqTypeService, apqTypeDomain, navigationService, tipSharedService, router);
        this.apqTypeActivationService = apqTypeActivationService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = apqTypeDomain;
        
    }
    
    ngOnInit(): void {
        super.onInit();
        if (this.domain.timeOfDayWarn) {
            this.domain.timeOfDayWarn = false;
            this.doFocus("nextRunDate");
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    scheduleStatusChanged() {
        if (this.domain.currentSelectedRecord.scheduleAutomation == "M") {
            this.domain.currentSelectedRecord.nextRunDate = null;
        } else {
            this.domain.currentSelectedRecord.nextRunDate = new Date();
            this.domain.currentSelectedRecord.nextRunDate.setHours(1, 0, 0, 0);
        }
        this.dataModified();
    }
}

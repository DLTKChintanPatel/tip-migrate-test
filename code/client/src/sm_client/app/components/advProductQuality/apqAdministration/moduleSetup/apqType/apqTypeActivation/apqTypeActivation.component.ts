// LINT_TAG 6A63B3F1725B22D190618D968A8B43E2677D32BB4B70A3FD534BF8964E3BA1C6
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed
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
        FormsModule
    ],    
  })
export class ApqTypeActivation extends ApqTypeCommonController implements OnInit, OnDestroy {
    apqTypeActivationService: ApqTypeActivationService;
    apqTypeService: ApqTypeService;
    domain: ApqTypeDomain;
    angularDataService: AngularDataService;

    constructor(apqTypeActivationService: ApqTypeActivationService, 
        apqTypeDomain: ApqTypeDomain, apqTypeService: ApqTypeService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("apqTypeActivation", apqTypeService, apqTypeDomain, navigationService, tipSharedService);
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

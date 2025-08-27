import { RouterModule } from '@angular/router';// LINT_TAG 216F6CB1C1B47C7C8EE59CBF80557490509B51B9FB04AAE51E0659F68CE791E5
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ApqTypeNotificationsService } from './apqTypeNotifications.service';
import { ApqTypeService } from '../apqType.service';
import { ApqTypeDomain } from '../apqType.domain';
import ApqTypeCommonController from '../apqTypeCommonController';

@Component({
	selector: 'apq-type-notifications',
	templateUrl: './apqTypeNotifications.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
  })
export class ApqTypeNotifications extends ApqTypeCommonController implements OnInit, OnDestroy {
    apqTypeNotificationsService: ApqTypeNotificationsService;
    apqTypeService: ApqTypeService;
    domain: ApqTypeDomain;

    constructor(apqTypeNotificationsService: ApqTypeNotificationsService, 
        apqTypeDomain: ApqTypeDomain, apqTypeService: ApqTypeService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("apqTypeNotifications", apqTypeService, apqTypeDomain, navigationService, tipSharedService);
        this.apqTypeNotificationsService = apqTypeNotificationsService;
        this.domain = apqTypeDomain;
    }
    
    ngOnInit(): void {
        super.onInit();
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
}// Missing CommonModule export

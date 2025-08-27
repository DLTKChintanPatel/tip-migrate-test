// LINT_TAG 6A63B3F1725B22D190618D968A8B43E2677D32BB4B70A3FD534BF8964E3BA1C6
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import CaTypeCommonController from '../caTypeCommonController';
import { CaTypeService } from '../caType.service';
import { CaTypeDomain } from '../caType.domain';
import { CaTypeNotificationsService } from './caNotifications.service';

@Component({
	selector: 'ca-notifications',
	templateUrl: './caNotifications.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
  })
export class CaTypeNotifications extends CaTypeCommonController implements OnInit, OnDestroy {
    caTypeNotificationsService: CaTypeNotificationsService;
    caTypeService: CaTypeService;
    domain: CaTypeDomain;
    angularDataService: AngularDataService;

    constructor(caTypeNotificationsService: CaTypeNotificationsService, 
        caTypeDomain: CaTypeDomain, caTypeService: CaTypeService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("integration", caTypeService, caTypeDomain, navigationService, tipSharedService);
        this.caTypeNotificationsService = caTypeNotificationsService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = caTypeDomain;
        
    }
    
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

}
// Add missing module exports for compatibility
export class CaEscalationModule {}

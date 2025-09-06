'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NcTypeSetupNotificationsService } from './ncTypeSetupNotifications.service';
import { NcTypeSetupService } from '../ncTypeSetup.service';
import { NcTypeSetupDomain } from '../ncTypeSetup.domain';
import { NcTypeSetupCommonController } from '../ncTypeSetupCommonController';

@Component({
	selector: 'nc-type-setup-notifications',
	templateUrl: './ncTypeSetupNotifications.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
  })
export class NcTypeSetupNotifications extends NcTypeSetupCommonController implements OnInit, OnDestroy {
    constructor(ncTypeSetupNotificationsService: NcTypeSetupNotificationsService, 
        ncTypeSetupDomain: NcTypeSetupDomain, ncTypeSetupService: NcTypeSetupService, tipSharedService: TipSharedService, router: Router) {
        super("ncTypeSetupNotifications", ncTypeSetupService, ncTypeSetupDomain, tipSharedService, router);
    }
    
    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export

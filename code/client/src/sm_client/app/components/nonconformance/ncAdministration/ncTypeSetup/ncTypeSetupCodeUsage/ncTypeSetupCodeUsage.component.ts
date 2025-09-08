'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NcTypeSetupCodeUsageService } from './ncTypeSetupCodeUsage.service';
import { NcTypeSetupService } from '../ncTypeSetup.service';
import { NcTypeSetupDomain } from '../ncTypeSetup.domain';
import { NcTypeSetupCommonController } from '../ncTypeSetupCommonController';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
	selector: 'nc-type-setup-code-usage',
	templateUrl: './ncTypeSetupCodeUsage.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
  })
export class NcTypeSetupCodeUsage extends NcTypeSetupCommonController implements OnInit, OnDestroy {
    constructor(ncTypeSetupCodeUsageService: NcTypeSetupCodeUsageService, 
        ncTypeSetupDomain: NcTypeSetupDomain, ncTypeSetupService: NcTypeSetupService, tipSharedService: TipSharedService, 
        public navigationService: NavigationService, router: Router) {
        super("ncTypeSetupCodeUsage", ncTypeSetupService, ncTypeSetupDomain, tipSharedService, router);
    }
    
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export

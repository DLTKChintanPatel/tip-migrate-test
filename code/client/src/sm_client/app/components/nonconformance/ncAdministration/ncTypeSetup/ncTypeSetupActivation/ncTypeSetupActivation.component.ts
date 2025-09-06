'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NcTypeSetupActivationService } from './ncTypeSetupActivation.service';
import { NcTypeSetupService } from '../ncTypeSetup.service';
import { NcTypeSetupDomain } from '../ncTypeSetup.domain';
import { NcTypeSetupCommonController } from '../ncTypeSetupCommonController';

@Component({
	selector: 'nc-type-setup-activation',
	templateUrl: './ncTypeSetupActivation.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
  })
export class NcTypeSetupActivation extends NcTypeSetupCommonController implements OnInit, OnDestroy {
    constructor(ncTypeSetupActivationService: NcTypeSetupActivationService, ncTypeSetupDomain: NcTypeSetupDomain, 
        ncTypeSetupService: NcTypeSetupService, tipSharedService: TipSharedService, router: Router) {
        super("ncTypeSetupActivation", ncTypeSetupService, ncTypeSetupDomain, tipSharedService, router);
    }
    
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export

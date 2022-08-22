// LINT_TAG 216F6CB1C1B47C7C8EE59CBF80557490509B51B9FB04AAE51E0659F68CE791E5
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import {UIRouter} from '@uirouter/angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NcTypeSetupIntegrationService } from './ncTypeSetupIntegration.service';
import { NcTypeSetupService } from '../ncTypeSetup.service';
import { NcTypeSetupDomain } from '../ncTypeSetup.domain';
import { NcTypeSetupCommonController } from '../ncTypeSetupCommonController';

@Component({
	selector: 'nc-type-setup-intregration',
	templateUrl: './ncTypeSetupIntegration.html'
  })
export class NcTypeSetupIntegration extends NcTypeSetupCommonController implements OnInit, OnDestroy {
    constructor(ncTypeSetupIntegrationService: NcTypeSetupIntegrationService, 
        ncTypeSetupDomain: NcTypeSetupDomain, ncTypeSetupService: NcTypeSetupService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("ncTypeSetupIntegration", ncTypeSetupService, ncTypeSetupDomain, uiRouter, tipSharedService);
    }
    
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
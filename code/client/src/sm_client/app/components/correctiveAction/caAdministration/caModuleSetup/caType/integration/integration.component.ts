'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import CaTypeCommonController from '../caTypeCommonController';
import { CaTypeService } from '../caType.service';
import { CaTypeDomain } from '../caType.domain';
import { CaTypeIntegrationService } from './integration.service';

@Component({
	selector: 'integration',
	templateUrl: './integration.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
  })
export class CaTypeIntegration extends CaTypeCommonController implements OnInit, OnDestroy {
    caTypeIntegrationService: CaTypeIntegrationService;
    caTypeService: CaTypeService;
    domain: CaTypeDomain;
    angularDataService: AngularDataService;

    constructor(caTypeIntegrationService: CaTypeIntegrationService, 
        caTypeDomain: CaTypeDomain, caTypeService: CaTypeService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("integration", caTypeService, caTypeDomain, navigationService, tipSharedService, router);
        this.caTypeIntegrationService = caTypeIntegrationService;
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

'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import CaTypeCommonController from '../caTypeCommonController';
import { CaTypeService } from '../caType.service';
import { CaTypeDomain } from '../caType.domain';
import { CaTypeRelationsService } from './caTypeRelations.service';

@Component({
	selector: 'ca-type-relations',
	templateUrl: './caTypeRelations.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
  })
export class CaTypeRelations extends CaTypeCommonController implements OnInit, OnDestroy {

    constructor(caTypeRelationsService: CaTypeRelationsService, 
        caTypeDomain: CaTypeDomain, caTypeService: CaTypeService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("caTypeRelations", caTypeService, caTypeDomain, navigationService, tipSharedService, router);
        
    }
    
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

}
export class CaTypeRelTaskPlanTemplateModule {}

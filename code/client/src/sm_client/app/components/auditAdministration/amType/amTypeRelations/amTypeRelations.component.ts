'use strict';
import { RouterModule } from '@angular/router';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AmTypeCommonController } from '../amTypeCommon.controller';
import { AmTypeService } from '../amType.service';
import { AmTypeDomain } from '../amType.domain';
import { AmTypeRelationsService } from './amTypeRelations.service';

@Component({
	selector: 'am-type-relations',
	templateUrl: './amTypeRelations.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})
export class AmTypeRelations extends AmTypeCommonController implements OnInit, OnDestroy {

    constructor(amTypeRelationsService: AmTypeRelationsService, amTypeDomain: AmTypeDomain, amTypeService: AmTypeService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("amTypeRelations", amTypeDomain, tipSharedService, amTypeService, navigationService, router);
        
    }
    
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

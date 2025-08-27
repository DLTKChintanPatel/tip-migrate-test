// LINT_TAG 6A63B3F1725B22D190618D968A8B43E2677D32BB4B70A3FD534BF8964E3BA1C6
'use strict';
import { RouterModule } from '@angular/router';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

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

    constructor(amTypeRelationsService: AmTypeRelationsService, amTypeDomain: AmTypeDomain, amTypeService: AmTypeService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("amTypeRelations", amTypeDomain, tipSharedService, amTypeService);
        
    }
    
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

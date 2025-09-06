import { Router, RouterModule } from '@angular/router';
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ApqTypeRelationsService } from './apqTypeRelations.service';
import { ApqTypeService } from '../apqType.service';
import { ApqTypeDomain } from '../apqType.domain';
import ApqTypeCommonController from '../apqTypeCommonController';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'apq-type-relations',
    templateUrl: './apqTypeRelations.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class ApqTypeRelations extends ApqTypeCommonController implements OnInit, OnDestroy {

    constructor(apqTypeRelationsService: ApqTypeRelationsService, apqTypeDomain: ApqTypeDomain,
        apqTypeService: ApqTypeService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("apqTypeRelations", apqTypeService, apqTypeDomain, navigationService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

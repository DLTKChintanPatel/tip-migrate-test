import { RouterModule, Router } from '@angular/router';
'use strict';
import { Component, OnDestroy, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';
import { SnReportsCommonController } from './snReportsCommon.controller';

@Component({
	selector: 'sn-reports',
    templateUrl: './snReports.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],  })
export class SnReports extends SnReportsCommonController implements OnInit, OnDestroy{

    constructor(navigationService : NavigationService, tipSharedService: TipSharedService, protected router: Router) {
        super("snReports", navigationService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

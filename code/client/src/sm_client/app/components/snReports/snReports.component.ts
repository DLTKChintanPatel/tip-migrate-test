import { RouterModule } from '@angular/router';// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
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

    constructor(navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("snReports", navigationService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

import { RouterModule } from '@angular/router';// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {FmeReportsService} from './fmeReports.service';
import {FmeReportsDomain} from './fmeReports.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { FmeReportsCommonController } from './fmeReportsCommon.controller';

@Component({
	selector: 'fme-reports',
    templateUrl: './fmeReports.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,        FormsModule
    ],  })
export class FmeReports extends FmeReportsCommonController implements OnInit, OnDestroy{
    domain: FmeReportsDomain;
    
    constructor(fmeReportsService: FmeReportsService, angularDataService: AngularDataService,
        fmeReportsDomain: FmeReportsDomain, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("fmeReports", fmeReportsService, angularDataService, navigationService, fmeReportsDomain, tipSharedService);

        this.domain = fmeReportsDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

}

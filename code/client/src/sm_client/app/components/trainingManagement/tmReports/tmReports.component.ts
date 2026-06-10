'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {TmReportsDomain} from './tmReports.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { TmReportsService } from './tmReports.service';
import { TmReportsCommonController } from './tmReportsCommon.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RouterOutlet } from '@angular/router';
@Component({
	selector: 'tm-reports',
    templateUrl: './tmReports.html',
    standalone: true,
    imports: [RouterOutlet, RouterModule]
})
export class TmReports extends TmReportsCommonController implements OnInit, OnDestroy{
    tmReportsService: any;
    angularDataService: AngularDataService;
    vari: any[];
    domain: TmReportsDomain;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;
    constructor(tmReportsService: TmReportsService,
        tmReportsDomain: TmReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super('tmReports',tmReportsService, messageDialogBoxService, navigationService, tmReportsDomain, tipSharedService, router);
        this.domain = tmReportsDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
}

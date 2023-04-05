// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {TmReportsDomain} from './tmReports.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { TmReportsService } from './tmReports.service';
import { TmReportsCommonController } from './tmReportsCommon.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';


@Component({
	selector: 'tm-reports',
    templateUrl: './tmReports.html'
  })
export class TmReports extends TmReportsCommonController implements OnInit, OnDestroy{
    tmReportsService: any;
    dataService: AngularDataService;
    vari: any[];
    domain: TmReportsDomain;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(tmReportsService: TmReportsService,
        tmReportsDomain: TmReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super('tmReports',tmReportsService, messageDialogBoxService, uiRouter, tmReportsDomain, tipSharedService);

        this.domain = tmReportsDomain;
        this.dataService = tipSharedService.angularDataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

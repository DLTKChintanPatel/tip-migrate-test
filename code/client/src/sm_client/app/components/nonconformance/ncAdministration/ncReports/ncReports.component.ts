// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {NcReportsService} from './ncReports.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { NcReportsCommonController} from './ncReportsCommon.controller';
import { NcReportsDomain } from './ncReports.domain';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';

@Component({
	selector: 'nc-reports',
    templateUrl: './ncReports.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        TipDownloadFileComponent
    ],    
  })
export class NcReports extends NcReportsCommonController implements OnInit, OnDestroy{
    ncReportsService: NcReportsService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: NcReportsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    
    constructor(ncReportsService: NcReportsService, angularDataService: AngularDataService,ncReportsDomain: NcReportsDomain,
         messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("ncReports", ncReportsService, angularDataService, messageDialogBoxService, navigationService, ncReportsDomain, tipSharedService);
        this.ncReportsService = ncReportsService;
        this.vari = this.angularDataService.returnLanguage();
        this.domain = ncReportsDomain;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.domain.tipDownloadFileComponent = this.tipDownloadFileComponent;
    }

    trackTabBy(item : any) {
		return item.value;
	}
}

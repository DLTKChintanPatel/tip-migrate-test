// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import {NcReportsService} from './ncReports.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { NcReportsCommonController} from './ncReportsCommon.controller';
import { NcReportsDomain } from './ncReports.domain';
import { TipDownloadFileComponent } from '../../../tipBasicComponents/tip-download-file/tip-download-file.component';
import { hideModal } from 'src/sm_client/app/utils/htmlComponentUtils';


@Component({
	selector: 'nc-reports',
    templateUrl: './ncReports.html'
  })
export class NcReports extends NcReportsCommonController implements OnInit, OnDestroy{
    ncReportsService: NcReportsService;
    dataService: DataService;
    vari: any[];
    domain: NcReportsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    
    constructor(ncReportsService: NcReportsService, dataService: DataService,ncReportsDomain: NcReportsDomain,
         messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("ncReports", ncReportsService, dataService, messageDialogBoxService, uiRouter, ncReportsDomain, tipSharedService);
        this.ncReportsService = ncReportsService;
        this.vari = this.dataService.returnLanguage();
        this.domain = ncReportsDomain;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    trackTabBy(item : any) {
		return item.value;
	}

    downloadReport() {
        hideModal('#downloadCommentsModel');
        this.tipDownloadFileComponent
        .downloadFileFromServer(this.domain.downloadParams);
    }
}

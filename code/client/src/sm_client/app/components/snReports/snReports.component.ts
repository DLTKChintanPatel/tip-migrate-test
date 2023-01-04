// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, OnDestroy, OnInit} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import {SnReportsService} from './snReports.service';
import {SnReportsDomain} from './snReports.domain';
import DataService from '../../common/dataservice/dataService';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';
import { SnReportsCommonController } from './snReportsCommon.controller';


@Component({
	selector: 'sn-reports',
    templateUrl: './snReports.html'
  })
export class SnReports extends SnReportsCommonController implements OnInit, OnDestroy{

    constructor(snReportsService: SnReportsService, dataService: DataService,
        snReportsDomain: SnReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("snReports", snReportsService, dataService, messageDialogBoxService, uiRouter, snReportsDomain, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

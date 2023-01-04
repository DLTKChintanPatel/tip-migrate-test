// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { SnReportsDomain } from './snReports.domain';
import BaseComponentController from '../baseComponent.controller';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';


export class SnReportsCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    snReportsService: any;
    domain: SnReportsDomain;

    constructor(name: string,snReportsService: any, dataService: DataService, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, snReportsDomain: SnReportsDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, null, tipSharedService);
        this.snReportsService = snReportsService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain = snReportsDomain;
    }
}


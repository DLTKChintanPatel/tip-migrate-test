'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';
import { Router } from '@angular/router';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SnReportsDomain } from './snReports.domain';
import BaseComponentController from '../baseComponent.controller';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';

export class SnReportsCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    snReportsService: any;
    domain: SnReportsDomain;

    constructor(name: string, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, navigationService, null, tipSharedService, router);
    }
}


// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SnReportsDomain } from './snReports.domain';
import BaseComponentController from '../baseComponent.controller';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';

export class SnReportsCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    snReportsService: any;
    domain: SnReportsDomain;

    constructor(name: string, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, navigationService, null, tipSharedService);
    }
}


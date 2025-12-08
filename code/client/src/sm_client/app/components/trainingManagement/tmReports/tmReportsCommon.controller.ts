'use strict';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

import {AngularDataService} from 'src/sm_client/app/common/dataservice/angularDataService.service';

import { TmReportsDomain} from './tmReports.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';

export class TmReportsCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    tmReportsService: any;
    domain: TmReportsDomain;
    moduleType: string;

    constructor(name: string,tmReportsService: any, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tmReportsDomain: TmReportsDomain, tipSharedService: TipSharedService, protected router: Router) {
        super(name, tipSharedService.angularDataService, navigationService, tmReportsDomain, tipSharedService, router);
        this.domain = tmReportsDomain;
        this.tmReportsService = tmReportsService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.moduleType = "TM";
    }

    getTmPwadmin() {
        return new Promise<string>((resolve) => {
            let params : any = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            return this.tmReportsService.getTmPwadmin(params)
                .subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.tmPwadmin = data.tmPwadmin;
                    }
                    resolve('');
                });
        });
    }
}

'use strict';

import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ApqReportsDomain } from "./apqReports.domain";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { ApqReportsService } from "./apqReports.service";

export class ApqReportsCommonController extends BaseComponentController {
    domain: ApqReportsDomain;
    constructor(name: string, private apqReportsService: ApqReportsService, navigationService: NavigationService, apqReportsDomain: ApqReportsDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, navigationService, apqReportsDomain, tipSharedService, router);

        this.domain = apqReportsDomain;
    }

    getApqTypes() {
        this.domain.activeApqTypes = [];
        this.domain.allApqTypes = [];
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.apqReportsService.getApqTypesForReport(params)).then(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return Promise.resolve(false);
            } else {
                this.domain.activeApqTypes = data.activeApqTypes;
                this.domain.allApqTypes = data.allApqTypes;
                return Promise.resolve(true);
            }
        });
    }
}
'use strict';

import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { RskReportsDomain } from "./rskReports.domain";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { RskReportsService } from "../../riskManagement/rskReports/rskReports.service";

export class RskReportsCommonController extends BaseComponentController {
    domain: RskReportsDomain;
    constructor(name: string, private rskReportsService: RskReportsService, navigationService: NavigationService, rskReportsDomain: RskReportsDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, navigationService, rskReportsDomain, tipSharedService, router);

        this.domain = rskReportsDomain;
    }

    getRskTypes() {
        this.domain.activeRskTypes = [];
        this.domain.allRskTypes = [];
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.rskReportsService.getRskTypesForReport(params)).then(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return Promise.resolve(false);
            } else {
                this.domain.activeRskTypes = data.activeRskTypes;
                this.domain.allRskTypes = data.allRskTypes;
                return Promise.resolve(true);
            }
        });
    }
}
'use strict';

import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import { UIRouter } from "@uirouter/core";
import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from "../../../sharedTools/tipSharedService.service";
import { RskReportsDomain } from "./rskReports.domain";
import { BaseRequestDTO } from "../../../common/dataservice/dto/baseRequestDTO.model";
import { firstValueFrom } from '../../../utils/observableUtils';
import { RskReportsService } from "../../riskManagement/rskReports/rskReports.service";

export class RskReportsCommonController extends BaseComponentController {
    domain: RskReportsDomain;
    constructor(name: string, private rskReportsService: RskReportsService, uiRouter: UIRouter, rskReportsDomain: RskReportsDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, uiRouter, rskReportsDomain, tipSharedService);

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
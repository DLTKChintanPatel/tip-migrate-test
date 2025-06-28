'use strict';

import { UIRouter } from "@uirouter/core";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CmReportsDomain } from "./cmReports.domain";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { CmReportsService } from "./cmReports.service";

export class CmReportsCommonController extends BaseComponentController {
    domain: CmReportsDomain;
    supplierRestricted: boolean;
    constructor(name: string, private cmReportsService: CmReportsService, uiRouter: UIRouter, cmReportsDomain: CmReportsDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, uiRouter, cmReportsDomain, tipSharedService);

        this.domain = cmReportsDomain;
        this.supplierRestricted = this.getSupplierRestrictionInformation().supplierRestricted;
    }

    getCmTypes() {
        this.domain.activeCmTypes = [];
        this.domain.allCmTypes = [];
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.cmReportsService.getCmTypesForReport(params)).then(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return Promise.resolve(false);
            } else {
                this.domain.activeCmTypes = data.activeCmTypes;
                this.domain.allCmTypes = data.allCmTypes;
                return Promise.resolve(true);
            }
        });
    }
}
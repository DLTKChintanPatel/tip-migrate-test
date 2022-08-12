'use strict';
import {ElementRef, Injectable, ViewChild} from "@angular/core";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import lodash from 'lodash';
import $log from 'hlog';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import BaseComponentController from "../../baseComponent.controller";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { FmeReportsDomain } from "./fmeReports.domain";
import { FmeReportsService } from "./fmeReports.service";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";

@Injectable() 
export class FmeReportsCommonController extends BaseComponentController {
    fmeReportsService: FmeReportsService;
    domain: FmeReportsDomain;

    constructor(name: string, fmeReportsService: FmeReportsService, dataService: DataService, uiRouter : UIRouter, 
        fmeReportsDomain: FmeReportsDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, fmeReportsDomain, tipSharedService);

        this.domain = fmeReportsDomain;
        this.fmeReportsService = fmeReportsService;
    }

    getFmeTypes() {
        this.domain.activeFmeTypes = [];
        this.domain.allFmeTypes = [];
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.fmeReportsService.getFmeTypesForReport(params)).then(data => {
            $log.info('Received: ', data);
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return Promise.resolve(false);
            } else {
                this.domain.activeFmeTypes = data.activeFmeTypes;
                this.domain.allFmeTypes = data.allFmeTypes;
                return Promise.resolve(true);
            }
        });
    }

}

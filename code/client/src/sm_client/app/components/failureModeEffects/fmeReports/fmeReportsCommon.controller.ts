'use strict';
import {ElementRef, Injectable, ViewChild} from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import * as lodash from 'lodash';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import BaseComponentController from "../../baseComponent.controller";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { FmeReportsDomain } from "./fmeReports.domain";
import { FmeReportsService } from "./fmeReports.service";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";

export class FmeReportsCommonController extends BaseComponentController {
    domain: FmeReportsDomain;

    constructor(name: string, private fmeReportsService: FmeReportsService, angularDataService: AngularDataService, navigationService : NavigationService, 
        fmeReportsDomain: FmeReportsDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, fmeReportsDomain, tipSharedService, router);

        this.domain = fmeReportsDomain;
    }

    getFmeTypes() {
        this.domain.activeFmeTypes = [];
        this.domain.allFmeTypes = [];
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.fmeReportsService.getFmeTypesForReport(params)).then(data => {
            // TODO: Fix hlog usage - $log.info('Received: ', data);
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

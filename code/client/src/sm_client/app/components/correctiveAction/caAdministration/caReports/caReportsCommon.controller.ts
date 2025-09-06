'use strict';
import {ElementRef, Injectable, ViewChild} from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import * as lodash from 'lodash';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import {CaReportsService} from "./caReports.service";
import {CaReportsDomain} from "./caReports.domain";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import BaseComponentController from "../../../baseComponent.controller";
import {MESSAGE_DIALOG_BOX} from "src/sm_client/app/components/common/enums-angular";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";

@Injectable() 
export class CaReportsCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    caReportsService: CaReportsService;
    domain: CaReportsDomain;

    constructor(name: string, caReportsService: any, angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService,
                navigationService : NavigationService, caReportsDomain: CaReportsDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, caReportsDomain, tipSharedService, router);
        this.domain = caReportsDomain;
        this.caReportsService = caReportsService;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    getCaTypes() {
        this.domain.activeCaTypes  = [];
        this.domain.allCaTypes = [];
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.caReportsService.getCaTypesForReport(params)).then(data => {
            // TODO: Fix hlog usage - $log.info( 'Received: ', data );
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                return Promise.resolve(false);
            } else {
                this.domain.activeCaTypes = lodash.get(data, 'activeCaTypes', []);
                this.domain.allCaTypes = lodash.get(data, 'allCaTypes', []);
                return Promise.resolve(true);
            }
        });
    }

    validateDates(dateFrom, dateTo, focusId) {
        if (this.validateDateRange(dateFrom, dateTo) < 0) {
            this.messageDialogBoxService.show(this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $(focusId).trigger('focus');
            });
            return false;
        }
        return true;
    }

    openDownLoadWarningModal() {
        ($(this.domain.reportTypeSelectionModal.nativeElement) as any).modal('show');
    }
}

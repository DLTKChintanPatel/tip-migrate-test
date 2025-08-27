// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ApqProcessReportTypeGeneralService } from './apqProcessReportTypeGeneral.service';
import { ApqProcessReportTypeDomain } from '../apqProcessReportType.domain';
import {isObjectNullOrEmpty} from 'src/sm_client/app/utils/objectUtils';
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {ApqProcessReportTypeCommonController} from "../apqProcessReportTypeCommon.controller";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'apq-process-report-type-general',
    templateUrl: './apqProcessReportTypeGeneral.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
})
export class ApqProcessReportTypeGeneral extends ApqProcessReportTypeCommonController implements OnInit, OnDestroy {
    apqProcessReportTypeGeneralService: ApqProcessReportTypeGeneralService;
    domain: ApqProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newApqProcessReportTypeRecord: any;
    record: any;
    vari: any[];

    constructor(apqProcessReportTypeGeneralService: ApqProcessReportTypeGeneralService, angularDataService: AngularDataService,
                apqProcessReportTypeDomain: ApqProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("apqProcessReportTypeGeneral", angularDataService, apqProcessReportTypeDomain, messageDialogBoxService, navigationService, tipSharedService);

        this.apqProcessReportTypeGeneralService = apqProcessReportTypeGeneralService;
        this.domain = apqProcessReportTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();

        if(isObjectNullOrEmpty(this.domain.currentSelectedRecord) && !this.domain.newRecord) {
            this.setRecord(this.domain.currentSelectedRecord);
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

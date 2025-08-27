// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ChProcessReportTypeGeneralService } from './chProcessReportTypeGeneral.service';
import { ChProcessReportTypeDomain } from '../chProcessReportType.domain';
import {isObjectNullOrEmpty} from 'src/sm_client/app/utils/objectUtils';
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {ChProcessReportTypeCommonController} from "../chProcessReportTypeCommon.controller";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'ch-process-report-type-general',
    templateUrl: './chProcessReportTypeGeneral.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
})
export class ChProcessReportTypeGeneral extends ChProcessReportTypeCommonController implements OnInit, OnDestroy {
    chProcessReportTypeGeneralService: ChProcessReportTypeGeneralService;
    domain: ChProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    record: any;
    vari: any[];

    constructor(chProcessReportTypeGeneralService: ChProcessReportTypeGeneralService, angularDataService: AngularDataService,
                chProcessReportTypeDomain: ChProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("chProcessReportTypeGeneral", angularDataService, chProcessReportTypeDomain, messageDialogBoxService, navigationService, tipSharedService);

        this.chProcessReportTypeGeneralService = chProcessReportTypeGeneralService;
        this.domain = chProcessReportTypeDomain;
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

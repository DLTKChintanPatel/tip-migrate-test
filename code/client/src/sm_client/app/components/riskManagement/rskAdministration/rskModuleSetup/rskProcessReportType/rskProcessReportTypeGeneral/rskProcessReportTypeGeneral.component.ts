// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RskProcessReportTypeGeneralService } from './rskProcessReportTypeGeneral.service';
import { RskProcessReportTypeDomain } from '../rskProcessReportType.domain';
import {isObjectNullOrEmpty} from 'src/sm_client/app/utils/objectUtils';
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {RskProcessReportTypeCommonController} from "../rskProcessReportTypeCommon.controller";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'rsk-process-report-type-general',
    templateUrl: './rskProcessReportTypeGeneral.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
})
export class RskProcessReportTypeGeneral extends RskProcessReportTypeCommonController implements OnInit, OnDestroy {
    rskProcessReportTypeGeneralService: RskProcessReportTypeGeneralService;
    domain: RskProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    record: any;
    vari: any[];

    constructor(rskProcessReportTypeGeneralService: RskProcessReportTypeGeneralService, angularDataService: AngularDataService,
                rskProcessReportTypeDomain: RskProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("rskProcessReportTypeGeneral", angularDataService, rskProcessReportTypeDomain, messageDialogBoxService, navigationService, tipSharedService);

        this.rskProcessReportTypeGeneralService = rskProcessReportTypeGeneralService;
        this.domain = rskProcessReportTypeDomain;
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

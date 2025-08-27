// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CmProcessReportTypeGeneralService } from './cmProcessReportTypeGeneral.service';
import { CmProcessReportTypeDomain } from '../cmProcessReportType.domain';
import {isObjectNullOrEmpty} from 'src/sm_client/app/utils/objectUtils';
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {CmProcessReportTypeCommonController} from "../cmProcessReportTypeCommon.controller";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'cm-process-report-type-general',
    templateUrl: './cmProcessReportTypeGeneral.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
})
export class CmProcessReportTypeGeneral extends CmProcessReportTypeCommonController implements OnInit, OnDestroy {
    cmProcessReportTypeGeneralService: CmProcessReportTypeGeneralService;
    domain: CmProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    record: any;
    vari: any[];

    constructor(cmProcessReportTypeGeneralService: CmProcessReportTypeGeneralService, angularDataService: AngularDataService,
                cmProcessReportTypeDomain: CmProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("cmProcessReportTypeGeneral", angularDataService, cmProcessReportTypeDomain, messageDialogBoxService, navigationService, tipSharedService);

        this.cmProcessReportTypeGeneralService = cmProcessReportTypeGeneralService;
        this.domain = cmProcessReportTypeDomain;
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

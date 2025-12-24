import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SnProcessReportTypeGeneralService } from './snProcessReportTypeGeneral.service';
import { SnProcessReportTypeDomain } from '../snProcessReportType.domain';
import {isObjectNullOrEmpty} from 'src/sm_client/app/utils/objectUtils';
import MessageDialogBoxService from "../../../../messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {SnProcessReportTypeCommonController} from "../snProcessReportTypeCommon.controller";
import { NavigationService } from '../../../../../services/navigation.service';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
    selector: 'sn-process-report-type-general',
    templateUrl: './snProcessReportTypeGeneral.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        CapitalizeDirective,
        TipTrueFalseValueDirective
    ]
})
export class SnProcessReportTypeGeneral extends SnProcessReportTypeCommonController implements OnInit, OnDestroy {
    snProcessReportTypeGeneralService: SnProcessReportTypeGeneralService;
    domain: SnProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    record: any;
    vari: any[];

    constructor(snProcessReportTypeGeneralService: SnProcessReportTypeGeneralService, angularDataService: AngularDataService,
                snProcessReportTypeDomain: SnProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("snProcessReportTypeGeneral", angularDataService, snProcessReportTypeDomain, messageDialogBoxService, navigationService, tipSharedService, router);

        this.snProcessReportTypeGeneralService = snProcessReportTypeGeneralService;
        this.domain = snProcessReportTypeDomain;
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

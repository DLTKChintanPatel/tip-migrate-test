import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from '../../../../../services/navigation.service';
import { NcProcessReportTypeGeneralService } from './ncProcessReportTypeGeneral.service';
import { NcProcessReportTypeDomain } from '../ncProcessReportType.domain';
import {isObjectNullOrEmpty} from 'src/sm_client/app/utils/objectUtils';
import MessageDialogBoxService from "../../../../messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {NcProcessReportTypeCommonController} from "../ncProcessReportTypeCommon.controller";
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
    selector: 'nc-process-report-type-general',
    templateUrl: './ncProcessReportTypeGeneral.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrueFalseValueDirective
    ],
})
export class NcProcessReportTypeGeneral extends NcProcessReportTypeCommonController implements OnInit, OnDestroy {
    ncProcessReportTypeGeneralService: NcProcessReportTypeGeneralService;
    domain: NcProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    record: any;
    vari: any[];

    constructor(ncProcessReportTypeGeneralService: NcProcessReportTypeGeneralService, angularDataService: AngularDataService,
                ncProcessReportTypeDomain: NcProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("ncProcessReportTypeGeneral", angularDataService, ncProcessReportTypeDomain, messageDialogBoxService, navigationService, tipSharedService, router);

        this.ncProcessReportTypeGeneralService = ncProcessReportTypeGeneralService;
        this.domain = ncProcessReportTypeDomain;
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

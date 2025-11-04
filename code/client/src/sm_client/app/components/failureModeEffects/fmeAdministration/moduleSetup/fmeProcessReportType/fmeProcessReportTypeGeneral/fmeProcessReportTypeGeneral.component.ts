import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { FmeProcessReportTypeGeneralService } from './fmeProcessReportTypeGeneral.service';
import { FmeProcessReportTypeDomain } from '../fmeProcessReportType.domain';
import {isObjectNullOrEmpty} from 'src/sm_client/app/utils/objectUtils';
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {FmeProcessReportTypeCommonController} from "../fmeProcessReportTypeCommon.controller";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@Component({
    selector: 'fme-process-report-type-general',
    templateUrl: './fmeProcessReportTypeGeneral.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class FmeProcessReportTypeGeneral extends FmeProcessReportTypeCommonController implements OnInit, OnDestroy {
    fmeProcessReportTypeGeneralService: FmeProcessReportTypeGeneralService;
    domain: FmeProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    record: any;
    vari: any[];

    constructor(fmeProcessReportTypeGeneralService: FmeProcessReportTypeGeneralService, angularDataService: AngularDataService,
                fmeProcessReportTypeDomain: FmeProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("fmeProcessReportTypeGeneral", angularDataService, fmeProcessReportTypeDomain, messageDialogBoxService, navigationService, tipSharedService, router);

        this.fmeProcessReportTypeGeneralService = fmeProcessReportTypeGeneralService;
        this.domain = fmeProcessReportTypeDomain;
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

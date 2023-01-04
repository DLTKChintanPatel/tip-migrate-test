// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, OnDestroy, OnInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { UIRouter } from '@uirouter/angular';
import { FmeProcessReportTypeGeneralService } from './fmeProcessReportTypeGeneral.service';
import { FmeProcessReportTypeDomain } from '../fmeProcessReportType.domain';
import {isObjectNullOrEmpty} from 'src/sm_client/app/utils/objectUtils';
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import DataService from "../../../../../../common/dataservice/dataService";
import {FmeProcessReportTypeCommonController} from "../fmeProcessReportTypeCommon.controller";

@Component({
    selector: 'fme-process-report-type-general',
    templateUrl: './fmeProcessReportTypeGeneral.html'
})
export class FmeProcessReportTypeGeneral extends FmeProcessReportTypeCommonController implements OnInit, OnDestroy {
    fmeProcessReportTypeGeneralService: FmeProcessReportTypeGeneralService;
    domain: FmeProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    record: any;
    vari: any[];

    constructor(fmeProcessReportTypeGeneralService: FmeProcessReportTypeGeneralService, dataService: DataService,
                fmeProcessReportTypeDomain: FmeProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("fmeProcessReportTypeGeneral", dataService, fmeProcessReportTypeDomain, messageDialogBoxService, uiRouter, tipSharedService);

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

// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, OnDestroy, OnInit } from '@angular/core';
import { TipSharedService } from '../../../../../../sharedTools/tipSharedService.service';
import { UIRouter } from '@uirouter/angular';
import { CaProcessReportTypeGeneralService } from './caProcessReportTypeGeneral.service';
import { CaProcessReportTypeDomain } from '../caProcessReportType.domain';
import {isObjectNullOrEmpty} from '../../../../../../utils/objectUtils';
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "../../../../../../common/dataservice/angularDataService.service";
import {CaProcessReportTypeCommonController} from "../caProcessReportTypeCommon.controller";

@Component({
    selector: 'ca-process-report-type-general',
    templateUrl: './caProcessReportTypeGeneral.html',
    standalone: false
})
export class CaProcessReportTypeGeneral extends CaProcessReportTypeCommonController implements OnInit, OnDestroy {
    caProcessReportTypeGeneralService: CaProcessReportTypeGeneralService;
    domain: CaProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    record: any;
    vari: any[];

    constructor(caProcessReportTypeGeneralService: CaProcessReportTypeGeneralService, angularDataService: AngularDataService,
                caProcessReportTypeDomain: CaProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("caProcessReportTypeGeneral", angularDataService, caProcessReportTypeDomain, messageDialogBoxService, uiRouter, tipSharedService);

        this.caProcessReportTypeGeneralService = caProcessReportTypeGeneralService;
        this.domain = caProcessReportTypeDomain;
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

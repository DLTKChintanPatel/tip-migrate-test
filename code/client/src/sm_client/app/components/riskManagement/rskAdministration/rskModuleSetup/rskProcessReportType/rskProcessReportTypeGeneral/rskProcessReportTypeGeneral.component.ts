// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, OnDestroy, OnInit } from '@angular/core';
import { TipSharedService } from '../../../../../../sharedTools/tipSharedService.service';
import { UIRouter } from '@uirouter/angular';
import { RskProcessReportTypeGeneralService } from './rskProcessReportTypeGeneral.service';
import { RskProcessReportTypeDomain } from '../rskProcessReportType.domain';
import {isObjectNullOrEmpty} from '../../../../../../utils/objectUtils';
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "../../../../../../common/dataservice/angularDataService.service";
import {RskProcessReportTypeCommonController} from "../rskProcessReportTypeCommon.controller";

@Component({
    selector: 'rsk-process-report-type-general',
    templateUrl: './rskProcessReportTypeGeneral.html',
    standalone: false
})
export class RskProcessReportTypeGeneral extends RskProcessReportTypeCommonController implements OnInit, OnDestroy {
    rskProcessReportTypeGeneralService: RskProcessReportTypeGeneralService;
    domain: RskProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    record: any;
    vari: any[];

    constructor(rskProcessReportTypeGeneralService: RskProcessReportTypeGeneralService, angularDataService: AngularDataService,
                rskProcessReportTypeDomain: RskProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("rskProcessReportTypeGeneral", angularDataService, rskProcessReportTypeDomain, messageDialogBoxService, uiRouter, tipSharedService);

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

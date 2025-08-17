// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, OnDestroy, OnInit } from '@angular/core';
import { TipSharedService } from '../../../../../../sharedTools/tipSharedService.service';
import { UIRouter } from '@uirouter/angular';
import { CmProcessReportTypeGeneralService } from './cmProcessReportTypeGeneral.service';
import { CmProcessReportTypeDomain } from '../cmProcessReportType.domain';
import {isObjectNullOrEmpty} from '../../../../../../utils/objectUtils';
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "../../../../../../common/dataservice/angularDataService.service";
import {CmProcessReportTypeCommonController} from "../cmProcessReportTypeCommon.controller";

@Component({
    selector: 'cm-process-report-type-general',
    templateUrl: './cmProcessReportTypeGeneral.html',
    standalone: false
})
export class CmProcessReportTypeGeneral extends CmProcessReportTypeCommonController implements OnInit, OnDestroy {
    cmProcessReportTypeGeneralService: CmProcessReportTypeGeneralService;
    domain: CmProcessReportTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    record: any;
    vari: any[];

    constructor(cmProcessReportTypeGeneralService: CmProcessReportTypeGeneralService, angularDataService: AngularDataService,
                cmProcessReportTypeDomain: CmProcessReportTypeDomain, messageDialogBoxService: MessageDialogBoxService,
                uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("cmProcessReportTypeGeneral", angularDataService, cmProcessReportTypeDomain, messageDialogBoxService, uiRouter, tipSharedService);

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

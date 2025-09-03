import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import $log from 'hlog';
import { GageRRSummaryService } from "./gageRRSummary.service";
import { GageRRCommonController } from "../../gageRRCommon.controller";
import { GageRRDomain } from "../../gageRR.domain";

@Component({
    selector: 'gage-rr-summary',
    templateUrl: './gageRRSummary.html',
    standalone: false
})

export class GageRRSummary extends GageRRCommonController implements OnInit, OnDestroy{
    gageRRSummaryService: GageRRSummaryService;
    angularDataService: AngularDataService;
    domain: GageRRDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];

    constructor(gageRRSummaryService: GageRRSummaryService, angularDataService: AngularDataService, gageRRAnalysisDomain: GageRRDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("gageRRSummary", angularDataService, uiRouter, gageRRAnalysisDomain, tipSharedService);
        this.gageRRSummaryService = gageRRSummaryService;
        this.angularDataService = angularDataService;
        this.domain = gageRRAnalysisDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
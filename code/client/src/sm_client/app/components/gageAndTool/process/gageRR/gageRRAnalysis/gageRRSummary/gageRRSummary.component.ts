import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { GageRRSummaryService } from "./gageRRSummary.service";
import { GageRRCommonController } from "../../gageRRCommon.controller";
import { GageRRDomain } from "../../gageRR.domain";

@Component({
    selector: 'gage-rr-summary',
    templateUrl: './gageRRSummary.html',
})

export class GageRRSummary extends GageRRCommonController implements OnInit, OnDestroy{
    gageRRSummaryService: GageRRSummaryService;
    dataService: DataService;
    domain: GageRRDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];

    constructor(gageRRSummaryService: GageRRSummaryService, dataService: DataService, gageRRAnalysisDomain: GageRRDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("gageRRSummary", dataService, uiRouter, gageRRAnalysisDomain, tipSharedService);
        this.gageRRSummaryService = gageRRSummaryService;
        this.dataService = dataService;
        this.domain = gageRRAnalysisDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { GageRRAnalysisAngularCommonController } from "../gageRRAnalysisAngularCommon.controller";
import { GageRRAnalysisAngularDomain } from "../gageRRAnalysisAngular.domain";
import { GageRRSummaryAngularService } from "./gageRRSummaryAngular.service";

@Component({
    selector: 'gage-rr-summary-angular',
    templateUrl: './gageRRSummaryAngular.html',
})

export class GageRRSummaryAngular extends GageRRAnalysisAngularCommonController implements OnInit, OnDestroy{
    gageRRSummaryAngularService: GageRRSummaryAngularService;
    dataService: DataService;
    domain: GageRRAnalysisAngularDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];

    constructor(gageRRSummaryAngularService: GageRRSummaryAngularService, dataService: DataService, gageRRAnalysisAngularDomain: GageRRAnalysisAngularDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("gageRRSummaryAngular", dataService, uiRouter, gageRRAnalysisAngularDomain, tipSharedService);
        this.gageRRSummaryAngularService = gageRRSummaryAngularService;
        this.dataService = dataService;
        this.domain = gageRRAnalysisAngularDomain;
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
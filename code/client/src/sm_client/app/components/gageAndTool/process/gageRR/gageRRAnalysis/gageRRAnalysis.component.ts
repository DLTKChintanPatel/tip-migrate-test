import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { GageRRCommonController } from "../gageRRCommon.controller";
import { GageRRDomain } from "../gageRR.domain";
import { GageRRAnalysisService } from "./gageRRAnalysis.service";

@Component({
    selector: 'gage-rr-analysis',
    templateUrl: './gageRRAnalysis.html',
})

export class GageRRAnalysis extends GageRRCommonController implements OnInit, OnDestroy{
    gageRRAnalysisService: GageRRAnalysisService;
    dataService: DataService;
    domain: GageRRDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];

    constructor(gageRRAnalysisService: GageRRAnalysisService, dataService: DataService, gageRRDomain: GageRRDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("gageRRAnalysis", dataService, uiRouter, gageRRDomain, tipSharedService);
        this.gageRRAnalysisService = gageRRAnalysisService;
        this.dataService = dataService;
        this.domain = gageRRDomain;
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
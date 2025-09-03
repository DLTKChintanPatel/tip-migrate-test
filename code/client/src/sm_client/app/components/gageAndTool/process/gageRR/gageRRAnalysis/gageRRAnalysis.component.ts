import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import $log from 'hlog';
import { GageRRCommonController } from "../gageRRCommon.controller";
import { GageRRDomain } from "../gageRR.domain";
import { GageRRAnalysisService } from "./gageRRAnalysis.service";

@Component({
    selector: 'gage-rr-analysis',
    templateUrl: './gageRRAnalysis.html',
    standalone: false
})

export class GageRRAnalysis extends GageRRCommonController implements OnInit, OnDestroy{
    gageRRAnalysisService: GageRRAnalysisService;
    angularDataService: AngularDataService;
    domain: GageRRDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];

    constructor(gageRRAnalysisService: GageRRAnalysisService, angularDataService: AngularDataService, gageRRDomain: GageRRDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("gageRRAnalysis", angularDataService, uiRouter, gageRRDomain, tipSharedService);
        this.gageRRAnalysisService = gageRRAnalysisService;
        this.angularDataService = angularDataService;
        this.domain = gageRRDomain;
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
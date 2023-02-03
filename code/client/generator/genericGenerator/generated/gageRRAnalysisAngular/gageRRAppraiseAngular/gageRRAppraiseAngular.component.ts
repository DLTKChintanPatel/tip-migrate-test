import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { GageRRAnalysisAngularCommonController } from "../gageRRAnalysisAngularCommon.controller";
import { GageRRAnalysisAngularDomain } from "../gageRRAnalysisAngular.domain";
import { GageRRAppraiseAngularService } from "./gageRRAppraiseAngular.service";

@Component({
    selector: 'gage-rr-appraise-angular',
    templateUrl: './gageRRAppraiseAngular.html',
})

export class GageRRAppraiseAngular extends GageRRAnalysisAngularCommonController implements OnInit, OnDestroy{
    gageRRAppraiseAngularService: GageRRAppraiseAngularService;
    dataService: DataService;
    domain: GageRRAnalysisAngularDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];

    constructor(gageRRAppraiseAngularService: GageRRAppraiseAngularService, dataService: DataService, gageRRAnalysisAngularDomain: GageRRAnalysisAngularDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("gageRRAppraiseAngular", dataService, uiRouter, gageRRAnalysisAngularDomain, tipSharedService);
        this.gageRRAppraiseAngularService = gageRRAppraiseAngularService;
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
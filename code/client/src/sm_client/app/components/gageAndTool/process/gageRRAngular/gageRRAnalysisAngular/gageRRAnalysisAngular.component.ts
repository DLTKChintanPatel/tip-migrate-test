import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { GageRRAngularCommonController } from "../gageRRAngularCommon.controller";
import { GageRRAngularDomain } from "../gageRRAngular.domain";
import { GageRRAnalysisAngularService } from "./gageRRAnalysisAngular.service";

@Component({
    selector: 'gage-rr-analysis-angular',
    templateUrl: './gageRRAnalysisAngular.html',
})

export class GageRRAnalysisAngular extends GageRRAngularCommonController implements OnInit, OnDestroy{
    gageRRAnalysisAngularService: GageRRAnalysisAngularService;
    dataService: DataService;
    domain: GageRRAngularDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];

    constructor(gageRRAnalysisAngularService: GageRRAnalysisAngularService, dataService: DataService, gageRRAngularDomain: GageRRAngularDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("gageRRAnalysisAngular", dataService, uiRouter, gageRRAngularDomain, tipSharedService);
        this.gageRRAnalysisAngularService = gageRRAnalysisAngularService;
        this.dataService = dataService;
        this.domain = gageRRAngularDomain;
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
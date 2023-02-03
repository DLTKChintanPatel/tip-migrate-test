import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { GageRRAnalysisAngularCommonController } from "../gageRRAnalysisAngularCommon.controller";
import { GageRRAnalysisAngularDomain } from "../gageRRAnalysisAngular.domain";
import { GageRRAppraiserAngularService } from "./gageRRAppraiserAngular.service";

@Component({
    selector: 'gage-rr-appraiser-angular',
    templateUrl: './gageRRAppraiserAngular.html',
})

export class GageRRAppraiserAngular extends GageRRAnalysisAngularCommonController implements OnInit, OnDestroy{
    gageRRAppraiserAngularService: GageRRAppraiserAngularService;
    dataService: DataService;
    domain: GageRRAnalysisAngularDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];

    constructor(gageRRAppraiserAngularService: GageRRAppraiserAngularService, dataService: DataService, gageRRAnalysisAngularDomain: GageRRAnalysisAngularDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("gageRRAppraiserAngular", dataService, uiRouter, gageRRAnalysisAngularDomain, tipSharedService);
        this.gageRRAppraiserAngularService = gageRRAppraiserAngularService;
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
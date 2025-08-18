import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
// MIGRATION: Replacing UI-Router with NavigationService
// import { UIRouter } from "@uirouter/core";
import { NavigationService } from "../../../../../../../services/navigation.service";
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
})

export class GageRRSummary extends GageRRCommonController implements OnInit, OnDestroy{
    gageRRSummaryService: GageRRSummaryService;
    angularDataService: AngularDataService;
    domain: GageRRDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];

    constructor(gageRRSummaryService: GageRRSummaryService, angularDataService: AngularDataService, gageRRAnalysisDomain: GageRRDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("gageRRSummary", angularDataService, navigationService, gageRRAnalysisDomain, tipSharedService);
        this.gageRRSummaryService = gageRRSummaryService;
        this.angularDataService = angularDataService;
        this.domain = gageRRAnalysisDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
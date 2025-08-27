import { RouterModule } from '@angular/router';
import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from '../../../../../services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
// TODO: Fix hlog import - import $log from "hlog";
import { GageRRCommonController } from "../gageRRCommon.controller";
import { GageRRDomain } from "../gageRR.domain";
import { GageRRAnalysisService } from "./gageRRAnalysis.service";

@Component({
    selector: 'gage-rr-analysis',
    templateUrl: './gageRRAnalysis.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})

export class GageRRAnalysis extends GageRRCommonController implements OnInit, OnDestroy{
    gageRRAnalysisService: GageRRAnalysisService;
    angularDataService: AngularDataService;
    domain: GageRRDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];

    constructor(gageRRAnalysisService: GageRRAnalysisService, angularDataService: AngularDataService, gageRRDomain: GageRRDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("gageRRAnalysis", angularDataService, navigationService, gageRRDomain, tipSharedService);
        this.gageRRAnalysisService = gageRRAnalysisService;
        this.angularDataService = angularDataService;
        this.domain = gageRRDomain;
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
}// Missing CommonModule export

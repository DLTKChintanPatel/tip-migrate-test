import { UIRouter } from "@uirouter/angular";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import { ChReportsDomain } from "./chReports.domain";
import { ChReportsService } from "./chReports.service";
import $log from 'hlog';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { ChReportsCommonController } from "./chReportsCommon.controller";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";

@Component({
    selector: 'ch-reports',
    templateUrl: './chReports.html',
    standalone: false
})
export class ChReports extends ChReportsCommonController implements OnInit, OnDestroy {

    chReportsService: ChReportsService;

    constructor(chReportsService: ChReportsService, angularDataService: AngularDataService, uiRouter: UIRouter, chReportsDomain: ChReportsDomain,tipSharedService: TipSharedService) {
        super("chReports", angularDataService, chReportsService, uiRouter, chReportsDomain, tipSharedService);

        this.chReportsService = chReportsService;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
   
}
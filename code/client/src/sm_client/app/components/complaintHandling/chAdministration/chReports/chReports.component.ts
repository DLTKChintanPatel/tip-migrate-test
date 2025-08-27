import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import { ChReportsDomain } from "./chReports.domain";
import { ChReportsService } from "./chReports.service";
// TODO: Fix hlog import - import $log from "hlog";
import { Component, OnDestroy, OnInit } from "@angular/core";
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChReportsCommonController } from "./chReportsCommon.controller";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
	selector: 'ch-reports',
	templateUrl: './chReports.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class ChReports extends ChReportsCommonController implements OnInit, OnDestroy {

    chReportsService: ChReportsService;

    constructor(chReportsService: ChReportsService, angularDataService: AngularDataService, navigationService: NavigationService, chReportsDomain: ChReportsDomain,tipSharedService: TipSharedService) {
        super("chReports", angularDataService, chReportsService, navigationService, chReportsDomain, tipSharedService);

        this.chReportsService = chReportsService;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
   
}// Missing CommonModule export

// LINT_TAG 95607DA97819BB11415EE4B6C3F11D8DDCC73E55AC0042933AEC8A536441CCAF
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { LoggedInUsersRequestDTO } from 'src/sm_client/app/common/dataservice/dto/loggedInUsersRequestDTO.model';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { LoggedInUsersDomain } from '../loggedInUsers.domain';
import { LoggedInUsersCommonController } from '../loggedInUsersCommon.controller';
import { LoggedInUsersChartService } from './loggedInUsersChart.service';

@Component({
    selector: 'logged-in-users-chart',
    templateUrl: './loggedInUsersChart.html'
})

export class LoggedInUsersChartComponent extends LoggedInUsersCommonController implements OnInit, OnDestroy {

    loggedInUsersChartService: LoggedInUsersChartService;
    domain: LoggedInUsersDomain;
    vari: any[];
    gridChoice: String;
    userData: any;
    radioItems:string[];
    chartSeries: any[];
    loginHistData:any;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(loggedInUsersChartService: LoggedInUsersChartService,
        loggedInUsersDomain: LoggedInUsersDomain,
        tipSharedService: TipSharedService) {

        super("loggedInUsersChart", loggedInUsersDomain, tipSharedService)
        this.loggedInUsersChartService = loggedInUsersChartService;
        this.domain = loggedInUsersDomain;
        this.vari = tipSharedService.angularDataService.languageObject;
        this.gridChoice = "line";

        this.radioItems =  ["line", "bar"];
        this.chartSeries = [
            { "valueField": "peak", "name": this.vari[0].PEAK },
            { "valueField": "avg", "name": this.vari[0].AVERAGE }
        ];
    }

    ngOnInit(): void {
        super.onInit();
        this.loadData();
        this.subscribeToEventQueueService(this.domain, "LOGGED_IN_USERS_REFRESH", () => {
            this.loadData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onValueChanged($event: any): void {
        this.gridChoice = $event.value;
    }

    onPointClick(e: any): void {
        e.target.select();
    }

    loadData(): void {
        let params: LoggedInUsersRequestDTO = {
            "loginId": this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
            "showAllBu": this.domain.showAllBu,
        };
        this.loggedInUsersChartService.getLoggedInUsersHist(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.showWarningMessage(this.warningMessage);
            } else {
                if (data.loginHistData) {
                    this.loginHistData = data.loginHistData;
                } else {
                    this.loginHistData = [];
                }
            }
        });
    }
   
}

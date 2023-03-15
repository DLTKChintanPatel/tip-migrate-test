// LINT_TAG 95607DA97819BB11415EE4B6C3F11D8DDCC73E55AC0042933AEC8A536441CCAF
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { LoggedInUsersDomain } from '../loggedInUsers.domain';
import { LoggedInUsersChartService } from './loggedInUsersChart.service';

@Component({
    selector: 'logged-in-users-chart',
    templateUrl: './loggedInUsersChart.html'
})

export class LoggedInUsersChart extends BaseComponentController implements OnInit, OnDestroy {

    loggedInUsersChartService: LoggedInUsersChartService;
    dataService: DataService;
    domain: LoggedInUsersDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    gridChoice: String;
    userData: any;
    radioItems:string[];
    chartSeries: any[];
    loginHistData:any;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(loggedInUsersChartService: LoggedInUsersChartService,
        dataService: DataService,
        uiRouter:UIRouter,
        loggedInUsersDomain: LoggedInUsersDomain,
        tipSharedService: TipSharedService) {

        super("loggedInUsersChart",dataService,uiRouter, loggedInUsersDomain, tipSharedService)
        this.loggedInUsersChartService = loggedInUsersChartService;
        this.domain = loggedInUsersDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.vari = dataService.languageObject;
        this.gridChoice = "line";
        this.dataService = dataService;

        this.radioItems =  ["line", "bar"];
        this.chartSeries = [
            { "valueField": "peak", "name": this.vari[0].PEAK },
            { "valueField": "avg", "name": this.vari[0].AVERAGE }
        ];


        this.loadData();
    }

    

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "LOGGED_IN_USERS_REFRESH", () => {
            this.loadData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    

    onValueChanged($event) {
        this.gridChoice = $event.value;
    }

    onPointClick(e) {
        e.target.select();
    }

    loadData() {
        let params = {
            "loginId": this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
            "showAllBu": this.domain.showAllBu,
        };
        this.loggedInUsersChartService.getLoggedInUsersHist(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.loginHistData) {
                    this.loginHistData = data.loginHistData;
                } else {
                    this.loginHistData = [];
                }
            }
        });
    }

    refreshLoggedInUsersList() {
        //this.loadData();
    }
    
}

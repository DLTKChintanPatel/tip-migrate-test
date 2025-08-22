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
import { BasicDropdownElement } from 'src/sm_client/app/types/tipBasicTypes';
import { LoggedInUserHistObjDTO } from 'src/sm_client/app/common/dataservice/dto/loggedInUserHistObjDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'logged-in-users-chart',
    templateUrl: './loggedInUsersChart.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ],
    
})

export class LoggedInUsersChartComponent extends LoggedInUsersCommonController implements OnInit, OnDestroy {

    loggedInUsersChartService: LoggedInUsersChartService;
    domain: LoggedInUsersDomain;
    vari: any[];
    gridChoice: String;
    userData: any;
    radioItems:string[];
    chartSeries: any[];
    loginHistData: Map<String, LoggedInUserHistObjDTO[]>;
    workflowChoice: String;
    workflowRadioItems: BasicDropdownElement[];

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(loggedInUsersChartService: LoggedInUsersChartService,
        loggedInUsersDomain: LoggedInUsersDomain,
        tipSharedService: TipSharedService) {

        super("loggedInUsersChart", loggedInUsersDomain, tipSharedService)
        this.loggedInUsersChartService = loggedInUsersChartService;
        this.domain = loggedInUsersDomain;
        this.vari = tipSharedService.angularDataService.languageObject;
        this.loadDefaultChartSetup();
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

    loadDefaultChartSetup() {
        this.gridChoice = "line";
        this.workflowChoice = "T";

        this.radioItems =  ["line", "bar"];
        this.workflowRadioItems = [
            {
                "id": "T",
                "name": "TIPQA"
            }, 
            {
                "id": "S",
                "name": "TIPSFE"
            },
            {
                "id": "R",
                "name": this.vari[0].READ_ONLY
            }
    ]
        this.chartSeries = [
            { "valueField": "peak", "name": this.vari[0].PEAK },
            { "valueField": "avg", "name": this.vari[0].AVERAGE }
        ];
        this.loginHistData = new Map();
        this.loginHistData.set("T", []);
        this.loginHistData.set("S", []);
        this.loginHistData.set("R", []);
    }

    onValueChanged($event: any): void {
        this.gridChoice = $event.value;
    }

    onWorkflowValueChanged($event: any): void {
        this.workflowChoice = $event.value;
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
                this.populateHistoryDataMap("T", data.tipqaLoginHistData);
                this.populateHistoryDataMap("S", data.tipSfeLoginHistData);
                this.populateHistoryDataMap("R", data.readOnlyLoginHistData);
                
            }
        });
    }

    populateHistoryDataMap(userType: string, loginHistData: LoggedInUserHistObjDTO[]) {
        this.loginHistData.set(userType, loginHistData? loginHistData: []);
    }
   
}

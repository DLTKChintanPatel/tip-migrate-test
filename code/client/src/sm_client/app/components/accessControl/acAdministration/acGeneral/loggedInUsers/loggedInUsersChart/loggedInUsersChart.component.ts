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

        this.radioItems =  ["line", "bar"];
        this.chartSeries = [
            { "valueField": "peak", "name": this.vari[0].PEAK },
            { "valueField": "avg", "name": this.vari[0].AVERAGE }
        ];


        this.loadData();
    }

    /*
    constructor ( dataService, loggedInUsersDomain, loggedInUsersChartService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( 'loggedInUsersChart', dataService, loggedInUsersDomain, loggedInUsersChartService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );

        this.loggedInUsersChartService = loggedInUsersChartService;
        this.userData = this.dataService.getUser().getUserData();

        this.messageDialogBoxService = messageDialogBoxService;
        this.dataService = dataService;
        this.vari = this.dataService.returnLanguage();

        let self = this;

        $scope.$on('LOGGED_IN_USERS_REFRESH', function() {
            self.loadData();
        });
        this.gridChoice = "line";
        this.configRadio(this);
        this.loginHistData = [];
        this.loadData();
        //this.configGrids();
    }
    */

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    /*
    configRadio(self) {
        this.radioOption = {
            "items": ["line", "bar"],
            "value": self.gridChoice,
            "layout": "horizontal",
            "onValueChanged": function (e) {
                self.gridChoice = e.value;
            }
        };
    }
    */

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
                // todo: check it again 
                //this.configGrids();
            }
        });
    }

    refreshLoggedInUsersList() {
        //this.loadData();
    }

    //todo: check the grid again ! 
    /*
    configGrids() {
        let self = this;
        this.loginHistLineChartInstance = {};
        this.loginHistLineChart = this.loginHistLineChartConfig(self);
        this.loginHistBarChart = this.loginHistBarChartConfig();
        // setTimeout(() => {
        //     self.loginHistLineChartInstance.repaint();
        // }, 0);
    }
    */
    

    /*
    loginHistBarChartConfig() {
        let chartOptions = {
            "dataSource": this.loginHistData,
            "commonSeriesSettings": {
                "argumentField": "date",
                "type": "bar",
                "hoverMode": "allArgumentPoints",
                "selectionMode": "allArgumentPoints",
                "label": {
                    "visible": true,
                    "format": {
                        "type": "fixedPoint",
                        "precision": 0
                    }
                }
            },
            "series": [
                { "valueField": "peak", "name": this.vari[0].PEAK },
                { "valueField": "avg", "name": this.vari[0].AVERAGE }
            ],
            // "title":  "Gross State Product within the Great Lakes Region",
            "legend": {
                "verticalAlignment": "bottom",
                "horizontalAlignment": "center"
            },
            "export": {
                "enabled": true
            },
            "onPointClick": function (e) {
                e.target.select();
            }
        };
        return chartOptions;
    }
    */

    /*
    loginHistLineChartConfig(self) {
        let chartOptions = {
            "palette": "Violet",
            "dataSource": this.loginHistData,
            "commonSeriesSettings": {
                "argumentField": "date"
            },
            "bindingOptions": {
                "commonSeriesSettings.type": "line"
            },
            "margin": {
                "bottom": 20
            },
            "argumentAxis": {
                "valueMarginsEnabled": false,
                "discreteAxisDivisionMode": "crossLabels",
                "grid": {
                    "visible": true
                }
            },
            "series": [
                { "valueField": "peak", "name": this.vari[0].PEAK },
                { "valueField": "avg", "name": this.vari[0].AVERAGE }
            ],
            "legend": {
                "verticalAlignment": "bottom",
                "horizontalAlignment": "center",
                "itemTextPosition": "bottom"
            },
            // "title": {
            //     "text":     "Energy Consumption in 2004",
            //     "subtitle": {
            //         "text": "(Millions of Tons, Oil Equivalent)"
            //     }
            // },
            "export": {
                "enabled": true
            },
            "tooltip": {
                "enabled": true
            },
            "onInitialized": function (e) {
                self.loginHistLineChartInstance = e.component;
            }
        };
        return chartOptions;
    }
    */

}

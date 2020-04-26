// LINT_TAG 1A00F09B355E592FC16B5A8BB1E06F2D46196AF347DEEE00666AE0FD2CD61E5A
'use strict';
import $log from 'hlog';
import LoggedInUsersController from '../loggedInUsers.controller';

class LoggedInUsersChartController extends LoggedInUsersController {
    constructor ( dataService, loggedInUsersDomain, loggedInUsersChartService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( 'loggedInUsersChart', dataService, loggedInUsersDomain, loggedInUsersChartService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );

        this.loggedInUsersChartService = loggedInUsersChartService;
        this.userData = this.dataService.getUser().getUserData();

        this.messageDialogBoxService = messageDialogBoxService;
        this.dataService = dataService;
        this.vari = this.dataService.returnLanguage();

        let self = this;

        $scope.$on('LOGGED_IN_USERS_REFRESH', function() {
            self.refreshLoggedInUsersList();
        });
        this.gridChoice = "line";
        this.configRadio(this);
        this.loginHistData = [];
        this.loadData();
        this.configGrids();
    }

    configRadio(self) {
        this.radioOption = {
            "items":          [ "line", "bar" ],
            "value":          self.gridChoice,
            "layout":         "horizontal",
            "onValueChanged": function(e) {
                self.gridChoice = e.value;
            }
        };
    }

    loadData() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
            "showAllBu":    true
        };
        this.loggedInUsersChartService.getLoggedInUsersHist(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.loggedInUsersList) {
                    this.domain.loginHistData = data.loginHistData;
                } else {
                    this.domain.loginHistData = [];
                }
            }
        });
    }

    refreshLoggedInUsersList() {
        //this.loadData();
    }

    configGrids() {
        this.loginHistLineChart = this.loginHistLineChart();
        this.loginHistBarChart = this.loginHistBarChartConfig();
    }

    loginHistBarChartConfig() {
        let chartOptions = {
            "dataSource":           this.loginHistData,
            "commonSeriesSettings": {
                "argumentField": "date",
                "type":          "bar",
                "hoverMode":     "allArgumentPoints",
                "selectionMode": "allArgumentPoints",
                "label":         {
                    "visible": true,
                    "format":  {
                        "type":      "fixedPoint",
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
                "verticalAlignment":   "bottom",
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

    loginHistLineChart() {
        let chartOptions = {
            "palette":              "Violet",
            "dataSource":           this.loginHistData,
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
                "valueMarginsEnabled":      false,
                "discreteAxisDivisionMode": "crossLabels",
                "grid":                     {
                    "visible": true
                }
            },
            "series": [
                { "valueField": "peak", "name": this.vari[0].PEAK },
                { "valueField": "avg", "name": this.vari[0].AVERAGE }
            ],
            "legend": {
                "verticalAlignment":   "bottom",
                "horizontalAlignment": "center",
                "itemTextPosition":    "bottom"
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
            }
        };
        return chartOptions;
    }
}

export default LoggedInUsersChartController;
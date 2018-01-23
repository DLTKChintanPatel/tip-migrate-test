'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class WoListService {

    constructor(dataService) {
        this.dataservice = dataService;
    }

    getData(params) {
        console.log("woList svc called");
        return this.dataservice.woListGet(params).then(result => result.data);
    }

    getSerials(params) {
        console.log("getSerials svc called");
        return this.dataservice.getWOSeriels(params).then(result => result.data);
    }

    getDashboardPreferences(params) {
        return {
            then: function(cb) {
                cb([
                    {
                      userType: 'INTERNAL',
                      prefDetails: "[{\"chartId\":1,\"chartName\":\"My chart 1\"},{\"chartId\":2,\"chartName\":\"My chart 2\"},{\"chartId\":3,\"chartName\":\"My chart 3\"}]"
                    },
                    {
                      userType: 'SUPPLIER',
                      prefDetails: "[{\"chartId\":2,\"chartName\":\"My chart 2\"},{\"chartId\":3,\"chartName\":\"My chart 3\"}]"
                    }
                  ]);
            }
        };
        // return [
        //     {
        //         "prefDetails": "[{\"chartType\":\"pie\",\"queryId\":\"NCBD\",\"title\":\"NON-CONFORMANCE BY DEFECT\"},{\"chartType\":\"bar\",\"queryId\":\"DPC\",\"title\":\"DELIVERY PERFORMANCE CASTINGS\"},{\"chartType\":\"bubble\",\"queryId\":\"BR\",\"title\":\"BLENDED RATINGS\"}]",
        //         "userType": "INTERNAL"
        //     },
        //     {
        //         "prefDetails": "[{\"queryId\":\"BR\",\"title\":\"BLENDED RATINGS\",\"chartType\":\"bubble\"},{\"queryId\":\"RIQ\",\"title\":\"RI QUALITY\",\"chartType\":\"candle\"}]",
        //         "userType": "SUPPLIER"
        //     }
        // ];
        return this.dataservice.getDashboardPreferences(params).then(result => result.data);
    }

    updateDashboardPrefs(params) {
        return this.dataservice.updateDashboardPrefs(params).then(result => result.data);
    }

    getDataForDashboardQuery(params) {
        return this.dataservice.getDataForDashboardQuery(params).then(result => result.data);
    }

    loadCharts(params) {
        console.log("wolistsvc:: loadcharts:: ", params);
        return this.dataservice.loadCharts(params);
    }

    deleteChart(params) {
        return this.dataservice.removeChart(params);
    }

    getDataForDashboardChart(params) {
        var data1 = [
            {
                time: '8 am',
                amount: 18
            },
            {
                time: '9 am',
                amount: 16
            },
            {
                time: '10 am',
                amount: 25
            }
        ];
        var data2 = [
            {
                time: '1/15',
                amount: 455
            },
            {
                time: '1/16',
                amount: 556
            },
            {
                time: '1/17',
                amount: 250
            }
        ];
        var data3 = [
            {
                time: 'Week 21',
                amount: 100
            },
            {
                time: 'Week 22',
                amount: 135
            },
            {
                time: 'Week 23',
                amount: 175
            }
        ];

        var dataToBePassed = data1;
        if (params.chartId === 2) {
            dataToBePassed = data2;
        } else if (params.chartId === 3) {
            dataToBePassed = data3;
        }
        return {
            then: function(cb) {
                cb(dataToBePassed);
            }
        };
        // return [
        //     {
        //         time: '8 am',
        //         amount: 12
        //     },
        //     {
        //         time: '9 am',
        //         amount: 6
        //     },
        //     {
        //         time: '10 am',
        //         amount: 25
        //     }
        // ];
        return this.dataservice.getDataForDashboardChart(params).then(result => result.data);
    }

    getAllChartsForUserType(params) {
        return [
            {
                chartId: 1,
                chartName: 'Dummy Chart'
            },
            {
                chartId: 2,
                chartName: 'Another Dummy Chart'
            }
        ];
        return this.dataservice.getAllChartsForUserType(params);
    }

    getDashboardPreferencesForUserType(params) {
        return [
            {
                chartId: 1,
                chartName: 'Dummy Chart',
                xAxisLabel: 'I am X-axis',
                yAxisLabel: 'I am Y-axis',
                xAxisField: 'time',
                yAxisField: 'amount',
                data: [
                    {
                        time: '8 am',
                        amount: 12
                    },
                    {
                        time: '9 am',
                        amount: 6
                    },
                    {
                        time: '10 am',
                        amount: 25
                    }
                ]
            },
            {
                chartId: 2,
                chartName: 'Another Dummy Chart',
                xAxisLabel: 'I am next X-axis',
                yAxisLabel: 'I am next Y-axis',
                xAxisField: 'time',
                yAxisField: 'amount',
                data: [
                    {
                        time: '1/15',
                        amount: 455
                    },
                    {
                        time: '1/16',
                        amount: 556
                    },
                    {
                        time: '1/17',
                        amount: 250
                    }
                ]
            }
        ];
        return this.dataservice.getDashboardPreferencesForUserType(params).then(result => result.data);
    }

    assignChartToDashboard(params) {
        return {
            then: function(cb) {
                cb(true);
            }
        };
        // return true;
        return this.dataservice.assignChartToDashboard(params).then(result => result.data);
    }

    removeChartFromDashboard(params) {
        return {
            then: function(cb) {
                cb(true);
            }
        };
        // return true;
        return this.dataservice.removeChartFromDashboard(params).then(result => result.data);
    }

    getAllCharts(params) {
        return {
            then: function(cb) {
                cb([
                    {
                        "chartId": 1,
                        "chartName": "My chart 1"
                    },
                    {
                        "chartId": 2,
                        "chartName": "My chart 2"
                    },
                    {
                        "chartId": 3,
                        "chartName": "My chart 3"
                    }
                ]);
            }
        }; 
        return this.dataservice.getAllCharts(params).then(result => result.data);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new WoListService(dataService);
    }
}

WoListService.factory.$inject = ['dataService'];
export default WoListService;

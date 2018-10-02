// LINT_TAG CDE0B5D27C182FBE454681784B55566DFDD36999D8851B86754A6BE0FA61B531
'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class DashboardService {

    constructor(dataService) {
        this.dataservice = dataService;
        this.dashboardGridData = null;
    }

    getSupplierDashboard(params){
        return this.dataservice.getSupplierDashboard(params).then(result => result.data);
    }

    getData(params) {
        console.log("dashboard svc called");
        return this.dataservice.dashboardGet(params).then(result => result.data);
    }

    getSerials(params) {
        console.log("getSerials svc called");
        return this.dataservice.getDashboardSerials(params).then(result => result.data);
    }

    getDashboardPreferences(params) {
        return this.dataservice.getDashboardPreferences(params).then(result => result.data);
    }

    updateDashboardPrefs(params) {
        return this.dataservice.updateDashboardPrefs(params).then(result => result.data);
    }

    getDataForDashboardQuery(params) {
        return this.dataservice.getDataForDashboardQuery(params).then(result => result.data);
    }

    loadCharts(params) {
        console.log("dashboardsvc:: loadcharts:: ", params);
        return this.dataservice.loadCharts(params);
    }

    deleteChart(params) {
        return this.dataservice.removeChart(params);
    }

    getDataForDashboardChart(params, hideLoadPanel) {
        // var dummyData =  [
        //     {
        //         "xAxisField": 8,
        //         "Time": "2018-01-24 14:49:34.0",
        //         "key":76
        //     },
        //     {
        //         "xAxisField": 15,
        //         "Time": "2018-02-24 14:49:34.0",
        //         "key":76
        //     },
        //     {
        //         "xAxisField": 26,
        //         "Time": "2018-03-24 14:49:34.0",
        //         "key":76
        //     },
        //     {
        //         "xAxisField": 5,
        //         "Time": "2018-04-24 14:49:34.0",
        //         "key":76
        //     }
        // ];
        // return {
        //     then: function (cb) {
        //         cb(dummyData);
        //     }
        // };
        return this.dataservice.getDataForDashboardChart(params, hideLoadPanel).then(result => result.data);
    }

    getAllChartsForUserType(params) {
        
        return this.dataservice.getAllChartsForUserType(params);
    }

    getDashboardPreferencesForUserType(params) {
        
        return this.dataservice.getDashboardPreferencesForUserType(params).then(result => result.data);
    }

    assignChartToDashboard(params) {
        return this.dataservice.assignChartToDashboard(params).then(result => result.data);
    }

    addChartToDashboard(params) {
        return this.dataservice.addChartToDashboard(params).then(result => result.data);
    }

    removeChartFromDashboard(params) {
        return this.dataservice.removeChartFromDashboard(params).then(result => result.data);
    }

    getAllCharts(params) {
        return this.dataservice.getAllCharts(params).then(result => result.data);
    }

    getDrillDownData(params) {
        // var dummyData = {
        //     data: [
        //         {
        //             column1: 'MAINTENANC.SUPPLIES',
        //             column2: 5
        //         },
        //         {
        //             column1: 'JDJ_SUPPLIES',
        //             column2: 3
        //         },
        //         {
        //             column1: 'ANAND-COMMODITY',
        //             column2: 28
        //         },
        //         {
        //             column1: 'EQUIPMENT.A/V',
        //             column2: 4
        //         }
        //     ],
        //     headers: [ 'column1', 'column2' ],
        //     displayKeys: [ 'Column One', 'Column Two' ]
        // };
        // // return dummyData;
        // return {
        //     then: function (cb) {
        //         cb(dummyData);
        //     }
        // }
        return this.dataservice.getDrillDownData(params).then(result => result.data);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DashboardService(dataService);
    }
}

DashboardService.factory.$inject = ['dataService'];
export default DashboardService;

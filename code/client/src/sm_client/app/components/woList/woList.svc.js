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
        
        return this.dataservice.getDataForDashboardChart(params).then(result => result.data);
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

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new WoListService(dataService);
    }
}

WoListService.factory.$inject = ['dataService'];
export default WoListService;

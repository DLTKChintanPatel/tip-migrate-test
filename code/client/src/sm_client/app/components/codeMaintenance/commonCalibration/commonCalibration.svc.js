// LINT_TAG AB95E39DC94BB19E0BE8587101FAE8FFA29EF1BB4EB53FE8F915296FE6838126
'use strict';
import $log from 'hlog';

class commonCalibrationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getIpSetup(params) {
        return this.dataService.getIpSetup(params).then(data => data.data);
    }

    queryCommonCalibration(params) {
        return this.dataService.queryCommonCalibration(params).then(data => data.data);
    }

    saveOrUpdateCommonCalibration(params) {
        return this.dataService.saveOrUpdateCommonCalibration(params).then(data => data.data);
    }

    deleteCommonCalibration(params) {
        return this.dataService.deleteCommonCalibration(params).then(data => data.data);
    }

    getRequiredToolsGridList(params) {
        return this.dataService.getGtCriteriaReqToolList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new commonCalibrationService(dataService);
    }
}

commonCalibrationService.factory.$inject = [ 'dataService' ];
export default commonCalibrationService;

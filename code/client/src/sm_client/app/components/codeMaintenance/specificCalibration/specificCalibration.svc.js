// LINT_TAG AEDC7ABC46C24FAD2F8FFF3AA945D33FF05243A041499382DC6F37D3635DD784
'use strict';
import $log from 'hlog';

class specificCalibrationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getIpSetup(params) {
        return this.dataService.getIpSetup(params).then(data => data.data);
    }

    getSpecificCalibrationList(params) {
        return this.dataService.getSpecificCalibrationList(params).then(data => data.data);
    }

    SaveOrUpdateSpecificCalibration(params) {
        return this.dataService.SaveOrUpdateSpecificCalibration(params).then(data => data.data);
    }

    deleteSpecificCalibration(params) {
        return this.dataService.deleteSpecificCalibration(params).then(data => data.data);
    }

    getRequiredToolsGridList(params) {
        return this.dataService.getGtCriteriaReqToolList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new specificCalibrationService(dataService);
    }
}

specificCalibrationService.factory.$inject = [ 'dataService' ];
export default specificCalibrationService;

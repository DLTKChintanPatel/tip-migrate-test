// LINT_TAG 72DF015FFEF27282F1749A0C49E0EA22C52E7E1410866BD09D6CB5E0DAE46283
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

    static factory(dataService) {
        return new specificCalibrationService(dataService);
    }
}

specificCalibrationService.factory.$inject = ['dataService'];
export default specificCalibrationService;

// LINT_TAG 641B516918C6C2BD6C56F07DE7E3DADA71A0C0623B2000C7AA74C5F18D795C44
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

specificCalibrationService.factory.$inject = [ 'dataService' ];
export default specificCalibrationService;

'use strict';
import $log from 'hlog';

class defaultCalibrationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getIpSetup(params) {
        return this.dataService.getIpSetup(params).then(data => data.data);
    }

    getDefaultCalibrationList(params) {
        return this.dataService.getDefaultCalibrationList(params).then(data => data.data);
    }

    SaveOrUpdateDefaultCalibration(params) {
        return this.dataService.SaveOrUpdateDefaultCalibration(params).then(data => data.data);
    }

    deleteDefaultCalibration(params) {
        return this.dataService.deleteDefaultCalibration(params).then(data => data.data);
    }

    static factory(dataService) {
        return new defaultCalibrationService(dataService);
    }
}

defaultCalibrationService.factory.$inject = ['dataService'];
export default defaultCalibrationService;

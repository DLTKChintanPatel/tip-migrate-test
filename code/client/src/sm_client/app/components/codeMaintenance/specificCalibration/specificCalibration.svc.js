// LINT_TAG C259C5643295FDDDA1D50CC92D8F8FEC9BC2E13AEF915446129DFAC0470F2C2E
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

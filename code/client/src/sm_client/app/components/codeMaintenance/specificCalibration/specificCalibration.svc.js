// LINT_TAG 880BFBC631969135FE0F499DF6CA7900185E598AE848B547912FF75C724DA69C
'use strict';
import $log from 'hlog';

class specificCalibrationService {
    constructor(dataService) {
        this.dataService = dataService;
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

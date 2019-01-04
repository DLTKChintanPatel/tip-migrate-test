'use strict';
import $log from 'hlog';

class gtTypeCalibrationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new gtTypeCalibrationService(dataService);
    }
}

gtTypeCalibrationService.factory.$inject = ['dataService'];
export default gtTypeCalibrationService;
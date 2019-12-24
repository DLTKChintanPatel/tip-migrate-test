// LINT_TAG 80E2EAC993AD4EFE07B9481E860B02568229E2D267138F5A395F220393A0FD15
'use strict';

class GtCalibrationHistoryService {
    constructor (dataService) {
        this.dataService = dataService;
    }
    static factory (dataService) {
        return new GtCalibrationHistoryService(dataService);
    }
}

GtCalibrationHistoryService.factory.$inject = [ 'dataService' ];
export default GtCalibrationHistoryService;
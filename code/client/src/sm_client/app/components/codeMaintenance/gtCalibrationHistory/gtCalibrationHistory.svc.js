// LINT_TAG 3BD9FE4EF24D83C4868BBEEB5071232ED8EF006409A0EF8AECA28C0644B0AAFA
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
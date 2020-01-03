// LINT_TAG 5D527DC3BFF4A3ECE48DC6B33E26E9749E7B0501BA8BA8255EEDF28F1F2C4846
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
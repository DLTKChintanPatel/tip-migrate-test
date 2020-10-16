// LINT_TAG C0DDA996882B4423587035F2622D0FFEEF67D2FB2D0CD7EEBFC296C043E4AFAC
'use strict';

class GtProcessCaliResultsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getGtCalibrationRecord(request) {
        return this.dataService.getGtCalibrationRecord(request).then(result => result.data);
    }

    getGtCalResultList(request) {
        return this.dataService.getGtCalResultList(request).then(result => result.data);
    }

    getGtStdToolsUsed(request) {
        return this.dataService.getGtStdToolsUsed(request).then(result => result.data);
    }

    getGtStdToolsUsedHistoryList(request) {
        return this.dataService.getGtStdToolsUsedHistoryList(request).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    saveUpdateDeleteCalibStdTools(request) {
        return this.dataService.saveUpdateDeleteCalibStdTools(request).then(result => result.data);
    }

    updateGtCalibResultRecord(request) {
        return this.dataService.updateGtCalibResultRecord(request).then(result => result.data);
    }

    getCalRecord(request) {
        return this.dataService.getCalRecord(request).then(result => result.data);
    }

    saveLabelData(request) {
        return this.dataService.saveLabelData(request).then(result => result.data);
    }

    static factory(dataService) {
        return new GtProcessCaliResultsService(dataService);
    }
}

GtProcessCaliResultsService.factory.$inject = [ 'dataService' ];
export default GtProcessCaliResultsService;

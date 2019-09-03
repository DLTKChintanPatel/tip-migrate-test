// LINT_TAG 8DE32A2D89A06A497693B6D619BF9E075C362F16A3F42DF2396BFD23CF795E21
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

    static factory(dataService) {
        return new GtProcessCaliResultsService(dataService);
    }
}

GtProcessCaliResultsService.factory.$inject = [ 'dataService' ];
export default GtProcessCaliResultsService;

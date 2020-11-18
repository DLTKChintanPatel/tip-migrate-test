// LINT_TAG 49D9CB24B950323F5EA49247D554E1AEEBF821D19F306C0D0A49A955A79B5419
'use strict';

class GtProcessPmResultsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getGtCalibrationRecord(request) {
        return this.dataService.getGtCalibrationRecord(request).then(result => result.data);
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

    getGtPmSchedulingList(request) {
        return this.dataService.getGtPmSchedulingList(request).then(result => result.data);
    }

    getGtCalResultList(request) {
        return this.dataService.getGtCalResultList(request).then(result => result.data);
    }

    updateGtCalibResultRecord(request) {
        return this.dataService.updateGtCalibResultRecord(request).then(result => result.data);
    }

    static factory(dataService) {
        return new GtProcessPmResultsService(dataService);
    }
}

GtProcessPmResultsService.factory.$inject = [ 'dataService' ];
export default GtProcessPmResultsService;

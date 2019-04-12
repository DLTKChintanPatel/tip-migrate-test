// LINT_TAG C0D62DB2C0E5C50101CA3A34102731549CD1285A300212F8C07DFB9310A7AFB0
'use strict';

class GtProcessCaliResultsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getGtCalibrationRecord(request){
        return this.dataService.getGtCalibrationRecord(request).then(result => result.data);
    }

    getGtStdToolsUsed(request){
        return this.dataService.getGtStdToolsUsed(request).then(result => result.data);
    }

    getGtStdToolsUsedHistoryList(request){
        return this.dataService.getGtStdToolsUsedHistoryList(request).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    saveUpdateDeleteCalibStdTools(request){
        return this.dataService.saveUpdateDeleteCalibStdTools(request).then(result => result.data);
    }

    updateGtCalibResultRecord(request){
        return this.dataService.updateGtCalibResultRecord(request).then(result => result.data);
    }

    static factory(dataService) {
        return new GtProcessCaliResultsService(dataService);
    }
}

GtProcessCaliResultsService.factory.$inject = ['dataService'];
export default GtProcessCaliResultsService;

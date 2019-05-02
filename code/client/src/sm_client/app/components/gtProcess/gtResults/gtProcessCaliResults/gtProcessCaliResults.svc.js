// LINT_TAG E0937A1E169AB8FB19CAA62D749C3E88A09E0EC49E64FF5297856C17CE619364
'use strict';

class GtProcessCaliResultsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getGtCalibrationRecord(request){
        return this.dataService.getGtCalibrationRecord(request).then(result => result.data);
    }

    getGtCalResultList(request) {
        return this.dataService.getGtCalResultList(request).then(result => result.data);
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

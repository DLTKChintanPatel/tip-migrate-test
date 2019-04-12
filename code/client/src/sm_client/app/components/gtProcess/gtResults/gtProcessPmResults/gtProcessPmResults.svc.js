// LINT_TAG 347B4AFBF0121CB7D4F689FCCBBA23D8F123A47573A78ACDFE820EE0F7D8C011
'use strict';

class GtProcessPmResultsService {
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

    getGtPmSchedulingList(request){
        return this.dataService.getGtPmSchedulingList(request).then(result => result.data);
    }

    updateGtCalibResultRecord(request){
        return this.dataService.updateGtCalibResultRecord(request).then(result => result.data);
    }

    static factory(dataService) {
        return new GtProcessPmResultsService(dataService);
    }
}

GtProcessPmResultsService.factory.$inject = ['dataService'];
export default GtProcessPmResultsService;

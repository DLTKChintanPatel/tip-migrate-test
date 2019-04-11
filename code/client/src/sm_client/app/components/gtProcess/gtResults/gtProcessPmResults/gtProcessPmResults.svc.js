// LINT_TAG EB9B06EEAAF91951998D95B95352B365A431FF71ED1FE5261B48E1AFCE90C8FA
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

// LINT_TAG 83B242FFFF8E56234A1C519A4861715F19314B1CA81C7C1C861B1E48E33718B7
'use strict';
class ReceivingInspectionTraceableCodesService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRIIdent(params) {
        return this.dataService.getRIIdent(params).then(result => result.data);
    }
    
    saveRITransactList(params) {
        return this.dataService.saveRITransactList(params).then(result => result.data);
    }

    updateSaveRiTransact(params) {
        return this.dataService.updateSaveRiTransact(params).then(result => result.data);
    }

    saveRiComment(params) {
        return this.dataService.saveRiComment(params).then(result => result.data);
    }
    
    static factory(dataService) {
        return new ReceivingInspectionTraceableCodesService(dataService);
    }
}

ReceivingInspectionTraceableCodesService.factory.$inject = [ 'dataService' ];
export default ReceivingInspectionTraceableCodesService;

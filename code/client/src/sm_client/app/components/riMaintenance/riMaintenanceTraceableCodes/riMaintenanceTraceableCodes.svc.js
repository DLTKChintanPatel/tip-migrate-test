// LINT_TAG 92F120BFE92F1C5E9946311058190F742102159D96ABAF970DA8F950A90FA6DE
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

    static factory(dataService) {
        return new ReceivingInspectionTraceableCodesService(dataService);
    }
}

ReceivingInspectionTraceableCodesService.factory.$inject = [ 'dataService' ];
export default ReceivingInspectionTraceableCodesService;

// LINT_TAG 866F1BEFAA79CD39B82032E9623E1937331AED33B3908F3D27F0FB0F77B39AB9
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

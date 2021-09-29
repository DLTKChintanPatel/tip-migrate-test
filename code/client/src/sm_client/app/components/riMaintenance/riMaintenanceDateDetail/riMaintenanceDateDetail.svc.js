// LINT_TAG C93945D085B6B5F9FF39972FB1FB5BCC5B7B5730200658F529AFA91FB673BD6F
'use strict';

class ReceivingInspectionDateDetailService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRIIdent(params) {
        return this.dataService.getRIIdent(params).then(result => result.data);
    }

    saveRITransactList(params) {
        return this.dataService.saveRITransactList(params).then(result => result.data);
    }

    updateSaveSrReceiver(params) {
        return this.dataService.updateSaveSrReceiver(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ReceivingInspectionDateDetailService(dataService);
    }
}

ReceivingInspectionDateDetailService.factory.$inject = [ 'dataService' ];
export default ReceivingInspectionDateDetailService;

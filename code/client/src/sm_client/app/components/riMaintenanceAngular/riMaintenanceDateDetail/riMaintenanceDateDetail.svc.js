// LINT_TAG 1DEDD7B368331DA01D6DE405FAA9ADA45575EE2C7CA134A569AFEC131BC0EBF6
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

    saveRiComment(params) {
        return this.dataService.saveRiComment(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ReceivingInspectionDateDetailService(dataService);
    }
}

ReceivingInspectionDateDetailService.factory.$inject = [ 'dataService' ];
export default ReceivingInspectionDateDetailService;

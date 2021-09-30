// LINT_TAG 3EB8C99C6C65E74BFFBC73E232286371EB39C5E7013D2D269E65ABED0EA46E0D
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
